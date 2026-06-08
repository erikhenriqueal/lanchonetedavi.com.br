"use client";

import { useState } from "react";

import {
  calculateOrderItemPrice,
  type OrderItemAdditionalDetails,
  type DetailedOrderItem,
} from "@/hooks/useLocalStorage";
import { formatBRLCents, limit } from "@/lib/number";
import { type AdditionalChoiceInput } from "@/lib/schemas/menu";

import { PopUpScreen } from "../ui/PopUpScreen";
import { ImagePlaceholder } from "../ui/ImagePlaceholder";
import { PlusMinusButton } from "../ui/PlusMinusButton";

type ItemCardProps = DetailedOrderItem & {
  additionals_choices: AdditionalChoiceInput[];

  onFinish: (item: DetailedOrderItem) => void;
  onClose: () => void;
};

export default function ItemCard({
  order_index,
  item_id,
  category_id,
  slug,
  amount,
  label,
  description,
  price,
  additionals: initialAdditionals,
  notes: initialNotes,
  additionals_choices,

  onFinish,
  onClose,
}: ItemCardProps) {
  const [itemAmount, setItemCount] = useState(amount);

  const [additionals, setAdditionals] = useState<
    OrderItemAdditionalDetails["additionals"]
  >(initialAdditionals || []);
  const [notes, setNotes] = useState(initialNotes || "");

  const handleItemIncrease = () => setItemCount(limit(itemAmount + 1, 1, 9));
  const handleItemDecrease = () => setItemCount(limit(itemAmount - 1, 1, 9));

  const handleAdditionalIncrease = (adtId: number) =>
    setAdditionals((adts) => {
      const target = adts.find((adt) => adt.item_id === adtId);
      if (target) {
        return adts.map((a) =>
          a.item_id === adtId
            ? { ...a, amount: limit(target.amount + 1, 0, 9) }
            : a,
        );
      }

      const adtInfo = additionals_choices.find((adt) => adt.item_id === adtId);
      if (!adtInfo) return adts;

      return [...adts, { ...adtInfo, amount: 1 }];
    });
  const handleAdditionalDecrease = (adtId: number) =>
    setAdditionals((adts) => {
      const target = adts.find((adt) => adt.item_id === adtId);
      if (target)
        return adts
          .map((a) =>
            a.item_id === adtId
              ? { ...a, amount: limit(a.amount - 1, 0, 9) }
              : a,
          )
          .filter((a) => a.amount > 0);

      const adtInfo = additionals_choices.find((adt) => adt.item_id === adtId);
      if (!adtInfo) return adts;

      return [...adts, { ...adtInfo, amount: 0 }];
    });

  return (
    <PopUpScreen onClose={onClose}>
      <div className="w-full max-w-lg h-full p-4 bg-background rounded-3xl border-2 border-t-0 border-border shadow-lg flex flex-col">
        <div className="w-full h-full pb-4 flex flex-col space-y-6 rounded-t-2xl overflow-auto [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {/* Header */}
          <div className="w-full flex flex-col justify-center space-y-4">
            {/* Image */}
            <div className="w-full aspect-square bg-[#00000050] rounded-2xl">
              <ImagePlaceholder color="#ddd" />
            </div>
            {/* Details */}
            <div className="w-full space-y-2">
              <div className="w-full flex justify-between gap-4">
                <h1 className="w-max text-2xl font-bold shrink line-clamp-3">
                  {label}
                </h1>
                <span className="text-3xl block w-max shrink-0">
                  {formatBRLCents(price)}
                </span>
              </div>
              <p className="text-[1.2rem] text-foreground-light">
                {description}
              </p>
            </div>
          </div>
          {/* Optionals */}
          {additionals_choices.length && (
            <div>
              <h2>Adicionais</h2>
              <div className="space-y-2">
                {additionals_choices.map((adt, i) => {
                  const selectedAdt = additionals.find(
                    (a) => a.item_id === adt.item_id,
                  );
                  return (
                    <div
                      key={i}
                      className="ml-2 flex justify-between items-center gap-4"
                    >
                      <h1 className="text-[1.2rem] w-max font-semibold shrink line-clamp-3">
                        {adt.label}
                      </h1>
                      <div className="w-min shrink-0 text-right *:float-right">
                        <span className="w-max text-xl font-bold whitespace-nowrap">
                          {formatBRLCents(
                            adt.price * (selectedAdt?.amount || 1),
                          )}
                        </span>
                        <PlusMinusButton
                          count={selectedAdt?.amount || 0}
                          onDecrease={() =>
                            handleAdditionalDecrease(adt.item_id)
                          }
                          onIncrease={() =>
                            handleAdditionalIncrease(adt.item_id)
                          }
                          disableMinus={!selectedAdt || selectedAdt.amount <= 0}
                          disablePlus={selectedAdt && selectedAdt.amount >= 9}
                          size=".7rem"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {/* Notes */}
          <div>
            <h2>Observações</h2>
            <label htmlFor="item-notes" className="mt-2">
              <input
                className="w-full mt-2 px-4 py-2 border-2 border-border rounded-2xl text-sm text-foreground-light"
                id="item-notes"
                name="item-notes"
                type="text"
                placeholder={'Gostaria de mudar algo? (ex. "Sem queijo")'}
                value={notes}
                onChange={(ev) => setNotes(ev.target.value)}
              />
            </label>
          </div>
        </div>
        <div className="w-full pt-4 flex items-center justify-between gap-4 bg-background border-t-2 border-border shrink-0">
          <div className="space-y-2">
            <PlusMinusButton
              count={itemAmount}
              onDecrease={handleItemDecrease}
              onIncrease={handleItemIncrease}
              disableMinus={itemAmount <= 1}
              disablePlus={itemAmount >= 9}
            />
            <span className="text-xl font-bold text-foreground leading-none float-right">
              <span className="text-lg text-foreground-light">Total:</span>{" "}
              {formatBRLCents(
                calculateOrderItemPrice({
                  additionals,
                  price,
                  amount,
                }),
              )}
            </span>
          </div>
          <button
            onClick={() => {
              const detailedOrderItem: Omit<DetailedOrderItem, "total_price"> =
                {
                  order_index,
                  amount: itemAmount,
                  item_id,
                  category_id,
                  slug,
                  label,
                  description,
                  price,
                  additionals:
                    additionals
                      ?.map((adt) => {
                        const fullAdt = additionals_choices.find(
                          (fadt) => fadt.item_id === adt.item_id,
                        );
                        if (!fullAdt) return;
                        return {
                          item_id: adt.item_id,
                          label: fullAdt.label,
                          amount: adt.amount,
                          price: fullAdt.price,
                        };
                      })
                      .filter((i) => i !== undefined) || [],
                  notes,
                };

              onFinish({
                ...detailedOrderItem,
                total_price: calculateOrderItemPrice(detailedOrderItem),
              });
            }}
            className="w-max py-4 px-6 bg-primary rounded-3xl border-2 border-primary-silence shadow-lg text-xl font-bold text-white cursor-pointer"
          >
            Selecionar
          </button>
        </div>
      </div>
    </PopUpScreen>
  );
}
