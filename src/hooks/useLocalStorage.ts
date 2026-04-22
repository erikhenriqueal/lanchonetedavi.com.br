import { type OrderItem, getMenuItemById } from "@/sampleData";
import { useEffect, useState } from "react";

// Global localStorage function
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}

export interface OrderItemData {
  orderIndex: number;
  itemId: string;
  additionals?: { itemId: string; amount: number }[];
  notes?: string;
}

export function useOrderItems() {
  const [orderItems, setOrderItems] = useLocalStorage<OrderItemData[]>(
    "order-items",
    [],
  );

  function getOrderItems(): OrderItemData[] {
    return orderItems;
  }

  function getOrderItemsDetailed(): (OrderItem & { orderIndex: number })[] {
    return orderItems.map((item) => {
      const fullMenuItem = getMenuItemById(item.itemId);
      const totalPrice =
        (fullMenuItem?.price || 0) +
        (item.additionals?.reduce((prev, curr) => {
          const adtPrice = fullMenuItem?.additionalsChoices.find(
            (adt) => adt.itemId === curr.itemId,
          )?.price;
          if (!adtPrice) return prev;
          return prev + curr.amount * adtPrice;
        }, 0) || 0);
        
      return {
        ...fullMenuItem,
        ...item,
        additionals: item.additionals?.map(adt => ({  }))
        totalPrice,
      };
    });
  }

  function addOrderItems(...items: OrderItemData[]) {
    const getLeastIndex = () => orderItems[orderItems.length - 1].orderIndex;
    setOrderItems((prev) => [
      ...prev,
      ...items.map((d) => ({ ...d, orderIndex: getLeastIndex() + 1 })),
    ]);
  }

  function updateOrderItems(
    newState:
      | OrderItemData[]
      | ((prevState: OrderItemData[]) => OrderItemData[]),
  ) {
    return setOrderItems(newState);
  }

  return {
    getOrderItems,
    getOrderItemsDetailed,
    addOrderItems,
    updateOrderItems,
  };
}
