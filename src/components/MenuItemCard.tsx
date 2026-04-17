import ImagePlaceholder from "./ImagePlaceholder";

export interface MenuItemCardProps {
  label: string;
  description: string;
  price: string;
  imageUrl?: string;
  onClick?: () => void;
}

export default function MenuItemCard({ label, description, price, onClick }: MenuItemCardProps) {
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
      <div className="max-w-52 h-32 flex flex-col justify-between text-right">
        <div className="h-full flex flex-col justify-between">
          <div className="wrap-anywhere">
            <h2 className="text-foreground text-lg font-bold mb-1">{label}</h2>
            <p className="text-muted-foreground text-sm leading-tight line-clamp-3">{description}</p>
          </div>
          <span className="text-foreground text-2xl font-medium whitespace-nowrap">{price}</span>
        </div>
      </div>
    </div>
  );
}