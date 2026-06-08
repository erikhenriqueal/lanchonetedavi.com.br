"use client";

import { useSyncExternalStore } from "react";

import { type MenuItem } from "@/lib/schemas/menu";
import { type OrderAdditionalInput, type OrderItem } from "@/lib/schemas/order";
import { getMenuItem } from "@/lib/menu";

import { type FullAddress } from "./useCEPInput";
import { parsePhone } from "./usePhoneInput";

type Listener = () => void;

const store = new Map<string, unknown>();
const listeners = new Map<string, Set<Listener>>();

function getSnapshot<T>(key: string, initialValue: T): T {
  if (!store.has(key)) {
    try {
      const raw =
        typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
      store.set(key, raw ? JSON.parse(raw) : initialValue);
    } catch {
      store.set(key, initialValue);
    }
  }
  return store.get(key) as T;
}

function setSnapshot<T>(key: string, newValue: T) {
  store.set(key, newValue);

  try {
    window.localStorage.setItem(key, JSON.stringify(newValue));
  } catch (e) {
    console.error("Failed to set local storage item", e);
  }

  listeners.get(key)?.forEach((listener) => listener());
}

function subscribe(key: string, listener: Listener) {
  if (!listeners.has(key)) listeners.set(key, new Set());
  listeners.get(key)!.add(listener);

  return () => {
    listeners.get(key)?.delete(listener);
  };
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const value = useSyncExternalStore(
    (listener) => subscribe(key, listener),
    () => getSnapshot(key, initialValue),
    () => initialValue,
  );

  const setValue = (newState: T | ((prev: T) => T)) => {
    const prev = getSnapshot(key, initialValue);
    const resolved =
      typeof newState === "function"
        ? (newState as (prev: T) => T)(prev)
        : newState;

    setSnapshot(key, resolved);
  };

  return [value, setValue] as const;
}

export interface OrderItemAdditionalDetails {
  additionals: (OrderAdditionalInput & {
    label: string;
    price: number;
  })[];
  amount: number;
  total_price: number;
}

export type DetailedOrderItem = Omit<
  MenuItem,
  "additionals_choices" | keyof OrderItem
> &
  Omit<OrderItem, keyof OrderItemAdditionalDetails> &
  OrderItemAdditionalDetails;

export const calculateOrderItemPrice = (orderItem: {
  price: number;
  amount: number;
  additionals: { price: number; amount: number }[];
}) => {
  return (
    orderItem.additionals.reduce(
      (prev, curr) => prev + curr.price * curr.amount,
      orderItem.price,
    ) * orderItem.amount
  );
};

export function useOrderItems() {
  const [orderItems, setOrderItems] = useLocalStorage<OrderItem[]>(
    "order-items",
    [],
  );

  function getOrderItem(orderIndex: number): OrderItem | undefined {
    return orderItems.find((o) => o.order_index === orderIndex);
  }

  function getOrderItems(): OrderItem[] {
    return orderItems;
  }

  function getOrderItemDetailed(
    orderIndex: number,
    menuItems: MenuItem[],
  ): DetailedOrderItem | undefined {
    const orderItem = getOrderItem(orderIndex);

    if (!orderItem) return;

    const fullMenuItem = getMenuItem(orderItem.item_id, menuItems);

    if (!fullMenuItem) return;

    const additionals =
      orderItem.additionals
        ?.map((adt) => {
          const fullAdt = fullMenuItem.additionals_choices.find(
            (fAdt) => fAdt.item_id === adt.item_id,
          );
          if (!fullAdt) return;

          return {
            item_id: adt.item_id,
            label: fullAdt.label,
            amount: adt.amount,
            price: fullAdt.price,
          };
        })
        .filter((i) => i !== undefined) || [];

    const detailedOrderItem: Omit<DetailedOrderItem, "total_price"> = {
      order_index: orderItem.order_index,
      item_id: orderItem.item_id,
      category_id: fullMenuItem.category_id,
      slug: fullMenuItem.slug,
      label: fullMenuItem.label,
      description: fullMenuItem.description,
      price: fullMenuItem.price,
      additionals,
      amount: orderItem.amount,
      notes: orderItem.notes,
    };

    return {
      ...detailedOrderItem,
      total_price: calculateOrderItemPrice(detailedOrderItem),
    };
  }

  function getOrderItemsDetailed(menuItems: MenuItem[]): DetailedOrderItem[] {
    return orderItems
      .map(({ order_index }) => getOrderItemDetailed(order_index, menuItems))
      .filter((i) => i !== undefined) as DetailedOrderItem[];
  }

  function addOrderItems(...items: OrderItem[]) {
    const getLeastIndex = (arr: OrderItem[]) =>
      arr.sort((a, b) => b.order_index - a.order_index)[0]?.order_index ?? 1;

    const isTwinItem = (a: OrderItem, b: OrderItem) => {
      if (a.item_id !== b.item_id) return false;
      if (a.notes !== b.notes) return false;

      const aAdts = a.additionals ?? [];
      const bAdts = b.additionals ?? [];
      if (aAdts.length !== bAdts.length) return false;

      return bAdts.every((bAdt) =>
        aAdts.some(
          (aAdt) =>
            aAdt.item_id === bAdt.item_id && aAdt.amount === bAdt.amount,
        ),
      );
    };

    setOrderItems((prev) => {
      const twins = new Set<number>();

      const updated = prev.map((existing) => {
        const twinItem = items.find((d) => isTwinItem(existing, d));
        if (twinItem) {
          twins.add(existing.order_index);
          return { ...existing, amount: existing.amount + twinItem.amount };
        }

        return existing;
      });

      const newItems = items
        .filter((d) => !prev.some((existing) => isTwinItem(existing, d)))
        .map((d, i) => ({ ...d, order_index: getLeastIndex(prev) + i + 1 }));

      return [...updated, ...newItems];
    });
  }

  function updateOrderItem(
    order_index: number,
    newState: OrderItem | ((prevState: OrderItem) => OrderItem),
  ) {
    return setOrderItems((prev) =>
      prev.map((p) =>
        p.order_index === order_index
          ? typeof newState === "function"
            ? newState(p)
            : newState
          : p,
      ),
    );
  }

  function updateOrderItems(
    newState: OrderItem[] | ((prevState: OrderItem[]) => OrderItem[]),
  ) {
    return setOrderItems(newState);
  }

  return {
    orderItems,

    getOrderItems,
    getOrderItemsDetailed,

    getOrderItem,
    getOrderItemDetailed,

    addOrderItems,
    updateOrderItem,
    updateOrderItems,
  };
}

export interface UserData {
  name: string;
  phone: string;
  address: Partial<FullAddress>;
}

export function useUserData() {
  const [userData, setUserData] = useLocalStorage<Partial<UserData>>(
    "user-data",
    {},
  );

  const normalizeUsername = (raw: string) =>
    raw
      .trim()
      .replace(/\s+/g, " ")
      .split(" ")
      .map((wrd) => wrd.charAt(0).toUpperCase() + wrd.slice(1))
      .join(" ");

  function updateUserData(
    newState:
      | Partial<UserData>
      | ((prevState: Partial<UserData>) => Partial<UserData>),
  ) {
    setUserData(newState);
  }

  function getUserData(): Partial<UserData> {
    return userData;
  }

  function setName(newName: string) {
    setUserData((prev) => ({ ...prev, name: normalizeUsername(newName) }));
  }
  function setPhone(newPhone: string) {
    setUserData((prev) => ({ ...prev, phone: parsePhone(newPhone) }));
  }
  function setAddress(
    newAddress:
      | Partial<UserData["address"]>
      | ((
          prevState: Partial<UserData["address"]>,
        ) => Partial<UserData["address"]>),
  ) {
    setUserData((prev) => ({
      ...prev,
      address:
        typeof newAddress === "function"
          ? newAddress(prev.address || {})
          : newAddress,
    }));
  }

  return {
    normalizeUsername,

    updateUserData,
    getUserData,
    setName,
    setPhone,
    setAddress,
  };
}
