"use client";

import { useEffect, useState } from "react";

import { type MenuItem, type OrderItem, getMenuItemById, getMenuItems } from "@/sampleData";

import ItemSelectScreen from "@/components/ItemSelectScreen";
import OrderReviewScreen from "@/components/OrderReviewScreen";
import FinishOrderButton from "@/components/FinishOrderButton";
import HomeHeader from "@/components/HomeHeader";
import HomeMenu from "@/components/HomeMenu";
// import { randomInt } from "@/lib/number";
import { useLocalStorage, useOrderItems } from "@/hooks/useLocalStorage";

export default function Home() {
  // const generateRandomOrderItem = (): OrderItem => {
  //   const additionalsOptions = [
  //     {
  //       label: "Extra Queijo",
  //       price: 3.00,
  //     }, {
  //       label: "Bacon",
  //       price: 4.00,
  //     }, {
  //       label: "Molho Especial",
  //       price: 2.50,
  //     }
  //   ];

  //   const notesOptions = [
  //     "Sem cebola, por favor.",
  //     "Pão sem glúten, se possível.",
  //     "Capriche no molho, adoro!",
  //     "Pode ser mais apimentado?",
  //     "Sem maionese, obrigado.",
  //   ];

  //   const items = getMenuItems();

  //   const item = items[randomInt(0, items.length - 1)];
  //   const additionals = randomInt(0, 3) === 0 ? [additionalsOptions[randomInt(0, additionalsOptions.length - 1)]] : undefined;
  //   const notes = randomInt(0, 3) === 0 ? notesOptions[randomInt(0, notesOptions.length - 1)] : undefined;

  //   const totalPrice = additionals?.length ? item.price + additionals.reduce((p, c) => p + c.price, 0) : item.price;

  //   return { ...item, additionals, notes, totalPrice };
  // }

  const { getOrderItems, getOrderItemsDetailed } = useOrderItems();

  const [isOrderReviewOpen, setIsOrderReviewOpen] = useState(false);

  const [selectedItem, selectItem] = useState<MenuItem | null>(null);

  return (
    <>
      {/* Selected Item Review */}
      {
        selectedItem &&
        <ItemSelectScreen
          {...selectedItem}
          onClose={() => selectItem(null)}
        />
      }

      {/* Order Details Screen */}
      {isOrderReviewOpen && <OrderReviewScreen items={getOrderItemsDetailed()} onClose={() => setIsOrderReviewOpen(false)} />}

      {/* Finish Order Button */}
      {
        getOrderItems().length &&
        <FinishOrderButton
          length={getOrderItems().length}
          onClick={() => setIsOrderReviewOpen(true)}
        />
      }

      <HomeHeader title="Lanchonete da Vi" description="A Melhor da Cidade!" />
      <HomeMenu onItemSelect={(itemId) => selectItem(getMenuItemById(itemId)!)} />
    </>
  );
}
