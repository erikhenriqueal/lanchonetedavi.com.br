"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

import { type MenuItem } from "@/lib/schemas/menu";
import { useOrderItems, type DetailedOrderItem } from "@/hooks/useLocalStorage";

import ItemCard from "./ItemCard";

export default function ItemModal({ item }: { item: MenuItem }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClose = () => {
    router.push(pathname, { scroll: false });
  };

  const { addOrderItems } = useOrderItems();

  const handleFinish = useCallback(
    (detailedItem: DetailedOrderItem) => {
      addOrderItems(detailedItem);
      router.back();
    },
    [addOrderItems, router],
  );

  return (
    <ItemCard
      order_index={-1}
      item_id={item.item_id}
      category_id={item.category_id}
      slug={item.slug}
      label={item.label}
      description={item.description}
      price={item.price}
      amount={1}
      additionals={[]}
      total_price={item.price}
      notes=""
      additionals_choices={item.additionals_choices}
      onFinish={handleFinish}
      onClose={handleClose}
    />
  );
}
