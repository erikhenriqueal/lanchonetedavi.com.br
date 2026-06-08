import { Suspense } from "react";

import { listCategoriesItems } from "@/lib/queries/categories";
import { type MenuCategory } from "@/lib/schemas/menu";

import HomeHeader from "@/components/HomeHeader";
import HomeMenu from "@/components/HomePage";

export const revalidate = 60;

export default async function MenuPage() {
  const categories = await listCategoriesItems().catch((err) => {
    console.error("Unexpected error fetching menu categories:", err);
    return [] as MenuCategory[];
  });

  const menuItems = categories.flatMap((c) => c.menu_items);

  return (
    <>
      <HomeHeader
        title="Lanchonete da Vi"
        description="A Melhor da Cidade!"
        menuItems={menuItems}
      />
      <Suspense
        fallback={
          <div className="p-8 text-center">Carregando itens do menu...</div>
        }
      >
        <HomeMenu menuCategories={categories} menuItems={menuItems} />
      </Suspense>
    </>
  );
}
