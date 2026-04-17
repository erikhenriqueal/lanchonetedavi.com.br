import ImagePlaceholder from "./ImagePlaceholder"

export interface OrderItemDetailsProps {
  label: string;
  price: string;
  additionals?: {
    label: string;
    price: string;
  }[];
  notes?: string;
  totalPrice?: string;
}

export default function OrderItemDetails({ label, price, additionals, notes, totalPrice }: OrderItemDetailsProps) {
  return (
    <div
      // onClick={onClick}
      className="w-full bg-background border border-border rounded-lg shadow-md p-4 flex flex-col"
    >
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
            <span className="text-foreground font-bold line-clamp-2 break-all">{label}</span>
            <span className="text-foreground font-medium">{price}</span>
          </div>
        </div>
      </div>
      {/* Others */}
      {additionals?.length || notes ? <div className="w-full mt-4 space-y-2">
        {/* Additionals */}
        {additionals?.length ? <div>
          {/* Additional Example */}
          {
            additionals.map((additional, i) => (
              <div key={i} className="flex flex-row justify-between">
                <span className="text-sm font-light text-foreground-light">+ {additional.label}</span>
                <span className="text-sm font-semibold text-foreground-light">{additional.price}</span>
              </div>
            ))
          }

        </div> : null}
        {/* Notes */}
        {notes ? (
          <div>
            <p className="text-sm font-normal text-foreground"><span className="font-semibold">Observação:</span> {notes}</p>
          </div>
        ) : null}
        {/* Total Price */}
        {additionals?.length ? <div className="border-t border-border pt-4 text-right">
          <span className="text-lg font-bold text-foreground-light">Total: {totalPrice}</span>
        </div> : null}
      </div> : null}
    </div>
  );
}