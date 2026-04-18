import { categories } from "@/sampleData";

import MenuItemCard from "./MenuItemCard";
import { formatBRL } from "@/lib/number";

export default function MenuCategoryItems({
  categoryId,
  title,
  onItemSelect,
  navbarHeight = 96,
}: {
  categoryId: string;
  title: string,
  onItemSelect: (itemId: string) => void;
  navbarHeight?: number;
}) {
  const category = categories.find(c => c.categoryId === categoryId);
  const categoryItems = category?.items || [];
  return (
    <div
      id={categoryId}
      className="w-full before:block before:w-full before:h-0.5 before:bg-border"
      style={{ scrollMargin: `${navbarHeight}px` }}
    >
      <div className="sm:text-center">
        <h2 className="text-xl font-bold my-4 ml-4">{title}</h2>
      </div>
      <div className="w-full grid grid-cols-[repeat(auto-fit,minmax(0,24rem))] justify-center gap-4">
        {
          categoryItems.map((item, i) => (
            <MenuItemCard
              key={i}
              label={item.label}
              description={item.description}
              price={formatBRL(item.price)}
              onClick={() => onItemSelect && onItemSelect(item.itemId)}
            />
          ))
        }
      </div>
    </div>
  );
}