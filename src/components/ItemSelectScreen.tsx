import { useState } from "react";
import { Plus, Minus } from "lucide-react";

import { getMenuItemById, MenuItem } from "@/sampleData";

import { formatBRL } from "@/lib/number";

import PopUpScreen from "./PopUpScreen";
import ImagePlaceholder from "./ImagePlaceholder";
import { useOrderItems } from "@/hooks/useLocalStorage";

export type ItemSelectScreenProps = MenuItem & {
  onClose: () => void;
}

export default function ItemSelectScreen({ itemId, label, description, price, onClose }: ItemSelectScreenProps) {
  const { addOrderItems } = useOrderItems();

  const itemAdditionals = getMenuItemById(itemId)?.additionalsChoices || [];

  const [additionals, setAdditionals] = useState<{ itemId: string; amount: number; }[]>([]);

  const calculateTotalPrice = () => additionals.reduce((prev, curr) => {
    const adtPrice = itemAdditionals.find(adt => adt.itemId === curr.itemId)?.price || 0;
    return prev + (curr.amount * adtPrice)
  }, price);

  // TODO: Solve it's problem (test increase/decrease)
  const parseAdditionalAmount = (amount: number) => amount > 9 ? 9 : amount < 0 ? 0 : amount;

  const handleAdditionalIncrease = (adtId: string) => setAdditionals(adts => {
    const target = adts.find(adt => adt.itemId === adtId);
    if (target) return adts.map(a => a.itemId === adtId ? { ...a, amount: parseAdditionalAmount(a.amount + 1) } : a);
    return [...adts, { itemId: adtId, amount: 1 }];
  });
  const handleAdditionalDecrease = (adtId: string) => setAdditionals(adts => {
    const target = adts.find(adt => adt.itemId === adtId);
    if (target) return adts.map(a => a.itemId === adtId ? { ...a, amount: parseAdditionalAmount(a.amount - 1) } : a);
    return [...adts, { itemId: adtId, amount: 0 }];
  });

  return (
    <PopUpScreen onClose={onClose}>
      <div className="w-full max-w-lg h-full p-4 bg-background rounded-3xl border-2 border-t-0 border-border shadow-lg">
        <div className="w-full h-full flex flex-col space-y-6 rounded-2xl overflow-auto [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {/* Header */}
          <div className="w-full flex flex-col justify-center space-y-4">
            {/* Image */}
            <div className="w-full aspect-square bg-[#00000050] rounded-2xl">
              <ImagePlaceholder color="#ddd" />
            </div>
            {/* Details */}
            <div className="w-full space-y-2">
              <div className="w-full flex justify-between gap-4">
                <h1 className="w-max text-2xl font-bold shrink line-clamp-3">{label}</h1>
                <span className="text-3xl block w-max shrink-0">{formatBRL(price)}</span>
              </div>
              <p className="text-[1.2rem] text-foreground-light">{description}</p>
            </div>
          </div>
          {/* Optionals */}
          {itemAdditionals.length && <div>
            <h2>Adicionais</h2>
            <div className="space-y-2">
              {itemAdditionals.map(adt => {
                const selectedAdt = additionals.find(a => a.itemId === adt.itemId);
                return (
                  <div key={adt.itemId} className="ml-2 flex justify-between items-center gap-4">
                    <h1 className="text-[1.2rem] w-max font-semibold shrink line-clamp-3">{adt.label}</h1>
                    <div className="w-min shrink-0 text-right">
                      <span className="w-max text-xl font-bold whitespace-nowrap">{formatBRL(adt.price * (selectedAdt?.amount || 1))}</span>
                      <div className="w-max *:inline-block space-x-2">
                        <button
                          className="aspect-square p-1 bg-background-light text-primary text-sm rounded-full border-2 border-background-silence cursor-pointer disabled:text-background-silence disabled:opacity-75"
                          onClick={() => handleAdditionalDecrease(adt.itemId)}
                          disabled={!selectedAdt || selectedAdt.amount <= 0}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="text-lg text-foreground-light">{selectedAdt?.amount || 0}</span>
                        <button
                          className="aspect-square p-1 bg-primary text-white text-sm rounded-full border-2 border-primary-silence cursor-pointer disabled:text-primary-silence disabled:opacity-75"
                          onClick={() => handleAdditionalIncrease(adt.itemId)}
                          disabled={selectedAdt && selectedAdt.amount >= 9}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>}
          {/* Notes */}
          <div>
            <h2>Observações</h2>
          </div>
          <div className="relative border-t-2 border-border pt-4 w-full flex items-center justify-between gap-4">
            <div>
              <span className="text-lg font-bold text-foreground-light float-right">Total: {formatBRL(calculateTotalPrice())}</span>
            </div>
            <button
              onClick={() => { }}
              className="w-max py-4 px-6 bg-primary rounded-3xl border-2 border-primary-silence shadow-lg text-2xl font-bold text-white"
            >
              Finalizar
            </button>
          </div>
        </div>
      </div>
    </PopUpScreen>
  );
}