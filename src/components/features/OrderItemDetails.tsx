import { SquarePen, Trash2 } from "lucide-react";

import { formatBRLCents } from "@/lib/number";
import { type DetailedOrderItem } from "@/hooks/useLocalStorage";

import { ImagePlaceholder } from "../ui/ImagePlaceholder";

export type OrderItemDetailsProps = Omit<
  DetailedOrderItem,
  "item_id" | "description" | "order_index" | "category_id"
> & {
  onDelete?: () => void;
  onEdit?: () => void;
};

export default function OrderItemDetails({
  amount,
  label,
  price,
  additionals,
  notes,
  total_price,
  onDelete,
  onEdit,
}: OrderItemDetailsProps) {
  return (
    <div className="relative w-full bg-background border border-border rounded-lg shadow-md p-4 flex flex-col">
      {/* Floating Buttons */}
      <div className="absolute w-full h-8 top-0 left-0 -translate-y-1/3 text-[1.125rem] align-middle text-center z-20">
        {/* Amount Icon */}
        <span className="float-left aspect-square h-full p-1 bg-primary text-white rounded-full align-middle leading-6">
          {amount}x
        </span>
        {/* Action Buttons */}
        {(onDelete || onEdit) && (
          <div className="h-full float-right flex flex-row gap-4 px-2 bg-primary text-white rounded-full border-2 border-primary-silence">
            {onDelete && (
              <button
                onClick={onDelete}
                className="py-auto cursor-pointer"
                type="button"
              >
                <Trash2 size="1.25rem" />
              </button>
            )}
            {onEdit && (
              <button onClick={onEdit} className="cursor-pointer" type="button">
                <SquarePen size="1.25rem" />
              </button>
            )}
          </div>
        )}
      </div>
      {/* Product Details */}
      <div className="flex flex-row gap-4">
        {/* Image */}
        <div className="w-24 h-24 shrink-0">
          <div className="relative w-full h-full bg-background rounded-md">
            {/* Image would go here */}
            <div className="absolute z-10 w-full h-full rounded-md bg-[#00000050]"></div>
            <div className="relative z-0">
              <ImagePlaceholder color="#ccc" />
            </div>
          </div>
        </div>
        {/* Information */}
        <div className="w-full h-24 flex flex-col justify-between">
          <div className="h-full flex flex-col justify-between text-lg text-right">
            <span className="text-foreground font-bold line-clamp-2 break-all">
              {label}
            </span>
            <span className="text-foreground font-medium">
              {formatBRLCents(price)}
              {amount > 1 && !additionals?.length && (
                <span className="text-sm font-light"> cada</span>
              )}
            </span>
          </div>
        </div>
      </div>
      {/* Others */}
      {additionals?.length || notes ? (
        <div className="w-full mt-4 space-y-2">
          {/* Additionals */}
          {additionals?.length ? (
            <div>
              {/* Additional Example */}
              {additionals.map((additional, i) => (
                <div key={i} className="flex flex-row justify-between">
                  <span className="text-sm font-light text-foreground-light">
                    + {additional.amount > 1 && `${additional.amount}x `}
                    {additional.label}
                  </span>
                  <span className="text-sm font-semibold text-foreground-light">
                    {formatBRLCents(additional.amount * additional.price)}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
          {/* Notes */}
          {notes ? (
            <div>
              <p className="text-sm font-normal text-foreground">
                <span className="font-semibold">Observação:</span> {notes}
              </p>
            </div>
          ) : null}
          {/* Total Price */}
          {additionals?.length ? (
            <div className="border-t border-border pt-4 text-right">
              <span className="text-lg font-bold text-foreground-light">
                Total: {formatBRLCents(total_price)}
                {amount > 1 && (
                  <span className="text-sm font-light"> cada</span>
                )}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
