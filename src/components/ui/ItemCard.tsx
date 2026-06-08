import { ImagePlaceholder } from "./ImagePlaceholder";

export interface ItemCardProps {
  label: string;
  description: string;
  price: string;
  imageUrl?: string;
  onClick?: () => void;
}

export function ItemCard({
  label,
  description,
  price,
  onClick,
}: ItemCardProps) {
  return (
    <div
      onClick={onClick}
      className="max-w-sm bg-background border border-border rounded-lg shadow-md p-4 grid grid-cols-[8rem_1fr] gap-4 items-start cursor-pointer"
    >
      {/* Image */}
      <div className="w-32 h-32 shrink-0">
        <div className="relative w-full h-full bg-background rounded-md">
          {/* Image would go here */}
          <div className="absolute z-10 w-full h-full rounded-md bg-[#00000050]"></div>
          <div className="relative z-0">
            <ImagePlaceholder color="#ccc" />
          </div>
        </div>
      </div>
      {/* Information */}
      <div className="max-w-52 h-32 flex flex-col justify-between text-right overflow-hidden">
        <h2 className="text-foreground text-lg font-bold mb-1 overflow-hidden shrink-0">
          {label}
        </h2>
        <p className="text-muted-foreground text-sm leading-tight overflow-hidden flex-1 min-h-0 self-end">
          {description}
        </p>
        <span className="text-foreground text-2xl font-medium shrink-0 mt-auto">
          {price}
        </span>
      </div>
    </div>
  );
}
