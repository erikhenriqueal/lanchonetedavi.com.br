"use client";

import { useRouter } from "next/navigation";

import { formatBRLCents } from "@/lib/number";

import { ItemCard } from "../ui/ItemCard";
import { type MenuCategory } from "@/lib/schemas/menu";

interface MenuCategoryItemsProps {
  categories: MenuCategory[];
  slug: string;
  navbarHeight?: number;
}

export default function MenuCategoryItems({
  categories,
  slug,
  navbarHeight = 96,
}: MenuCategoryItemsProps) {
  const router = useRouter();

  const category = categories.find((c) => c.slug == slug)!;
  const categoryItems = category?.menu_items || [];

  return (
    <div
      id={slug}
      className="w-full before:block before:w-full before:h-0.5 before:bg-border"
      style={{ scrollMarginTop: `${navbarHeight}px` }}
    >
      <div className="sm:text-center">
        <h2 className="text-xl font-bold my-4 ml-4">{category.label}</h2>
      </div>
      <div className="w-full grid grid-cols-[repeat(auto-fit,minmax(0,24rem))] justify-center gap-4">
        {categoryItems.map((item, i) => (
          <button
            onClick={() =>
              router.push(`/?produto=${item.slug}`, { scroll: false })
            }
            key={i}
          >
            <ItemCard
              key={i}
              label={item.label}
              description={item.description}
              price={formatBRLCents(item.price)}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
