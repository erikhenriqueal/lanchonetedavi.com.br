"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, useEffect, useMemo } from "react";

import { type MenuItem, type MenuCategory } from "@/lib/schemas/menu";
import { type DetailedOrderItem, useOrderItems } from "@/hooks/useLocalStorage";

import MenuCategoryItems from "./features/MenuCategoryItems";
import ItemCard from "./features/ItemCard";
import ItemModal from "./features/ItemModal";
import OrderItemDetails from "./features/OrderItemDetails";
import OrderReviewCard from "./features/OrderReviewCard";
import OrderReviewScreen from "./features/OrderReviewScreen";
import FinishOrderButton from "./features/FinishOrderButton";

export default function HomePage({
  menuCategories,
  menuItems,
}: {
  menuCategories: MenuCategory[];
  menuItems: MenuItem[];
}) {
  // "/?produto=slug" View Setup
  const searchParams = useSearchParams();

  const productSlug = searchParams.get("produto");
  const selectedProduct = menuItems.find((mi) => mi.slug === productSlug);

  // Initializing Variables

  const [isOrderReviewOpen, setIsOrderReviewOpen] = useState(false);
  const [editingOrderItem, setEditingOrderItem] =
    useState<DetailedOrderItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<DetailedOrderItem | null>(
    null,
  );

  const {
    getOrderItems,
    getOrderItemsDetailed,
    getOrderItemDetailed,
    updateOrderItem,
    updateOrderItems,
  } = useOrderItems();

  const detailedItems = useMemo(
    () => getOrderItemsDetailed(menuItems),
    // eslint-disable-next-line
    [menuItems, getOrderItems()],
  );

  // Select category by path hash

  const [selectedCategory, selectCategory] = useState<string>(() => {
    if (typeof window !== "undefined" && window.location.hash)
      return window.location.hash.substring(1);
    else return menuCategories[0]?.slug;
  });

  const handleCategoryClick = (slug: string) => {
    selectCategory(slug);

    const section = document.getElementById(slug);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - navbarHeight - 20,
        behavior: "smooth",
      });
    }

    window.history.replaceState(null, "", `#${slug}`);
  };

  // Calculate Navbar Height for Scroll Margin
  const catNavbarRef = useRef<HTMLDivElement>(null);
  const [navbarHeight, setNavbarHeight] = useState(0);

  useEffect(() => {
    if (catNavbarRef.current)
      setNavbarHeight(catNavbarRef.current.offsetHeight);
  }, []);

  // Jumps to the selected category on load/reload
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el)
        window.scrollTo({
          top: el.offsetTop - navbarHeight,
          behavior: "smooth",
        });
    }
  }, [navbarHeight]);

  // Categories Navbar Scroll Handling
  const categoriesNavRef = useRef<HTMLElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const navLeftScrollVelocity = useRef(0);
  const navLeftScrollFrameId = useRef<number | null>(null);

  // Handling navbar scroll animation and dragging
  useEffect(() => {
    const nav = categoriesNavRef.current;
    if (!nav) return;

    const animate = () => {
      if (!nav) return;

      nav.scrollLeft += navLeftScrollVelocity.current;
      navLeftScrollVelocity.current *= 0.9;

      if (
        Math.abs(navLeftScrollVelocity.current) < 0.1 ||
        nav.scrollLeft <= 0 ||
        nav.scrollLeft >= nav.scrollWidth - nav.clientWidth
      ) {
        navLeftScrollVelocity.current = 0;
        if (navLeftScrollFrameId.current)
          cancelAnimationFrame(navLeftScrollFrameId.current);
        navLeftScrollFrameId.current = null;
        return;
      }

      if (navLeftScrollFrameId.current)
        navLeftScrollFrameId.current = requestAnimationFrame(animate);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      navLeftScrollVelocity.current += e.deltaY * 0.2;

      if (!navLeftScrollFrameId.current)
        navLeftScrollFrameId.current = requestAnimationFrame(animate);
    };

    nav.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      nav.removeEventListener("wheel", handleWheel);
      if (navLeftScrollFrameId.current)
        cancelAnimationFrame(navLeftScrollFrameId.current);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!categoriesNavRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - categoriesNavRef.current.offsetLeft);
    setScrollLeft(categoriesNavRef.current.scrollLeft);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !categoriesNavRef.current) return;

    e.preventDefault();

    const x = e.pageX - categoriesNavRef.current.offsetLeft;
    const walk = (x - startX) * 1;
    categoriesNavRef.current.scrollLeft = scrollLeft - walk;
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    return () => window.removeEventListener("mouseup", handleMouseUp);
  }, []);

  // Update selectedCategory when a new category enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = entry.target.id;
            selectCategory(slug);

            const navItem = document.getElementById(`nav-${slug}`);
            navItem?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
              inline: "nearest",
            });
          }
        });
      },
      { rootMargin: `-${navbarHeight}px 0px -70% 0px` },
    );

    menuCategories.forEach((c) => {
      const el = document.getElementById(c.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [menuCategories, navbarHeight]);

  return (
    <main className="w-full px-4 pb-40 xl:grid xl:grid-cols-[1fr_24rem] xl:gap-4 *:min-w-0">
      {/* Deleting Confirmation */}
      {deletingItem && (
        <div className="fixed top-0 left-0 w-full h-full grid place-items-center px-8 bg-[#00000080] z-9999">
          <div className="w-full max-w-96 p-6 bg-background rounded-2xl border-2 border-border space-y-8">
            <h1 className="text-base text-center">
              Tem certeza que deseja remover o item abaixo de sua sacola?
            </h1>
            <OrderItemDetails {...deletingItem} />
            <div className="flex flex-row justify-between text-lg gap-4">
              <button
                onClick={() => {
                  updateOrderItems((prev) =>
                    prev.filter(
                      (p) => p.order_index !== deletingItem.order_index,
                    ),
                  );
                  setDeletingItem(null);
                }}
                className="px-4 py-2 bg-primary text-white border-2 border-primary-silence rounded-2xl"
              >
                Remover
              </button>
              <button
                onClick={() => setDeletingItem(null)}
                className="px-4 py-2 bg-background-light text-foreground-light border-2 border-border rounded-2xl"
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MenuItemScreen - Order Item Editing */}
      {editingOrderItem && (
        <ItemCard
          {...editingOrderItem}
          additionals_choices={
            menuItems.find((mi) => mi.item_id === editingOrderItem.item_id)
              ?.additionals_choices ?? []
          }
          onFinish={(item) => {
            updateOrderItem(item.order_index, item);
            setEditingOrderItem(null);
            setIsOrderReviewOpen(true);
          }}
          onClose={() => {
            setEditingOrderItem(null);
            setIsOrderReviewOpen(true);
          }}
        />
      )}

      {/* MenuItemScreen - Selected Product */}
      {selectedProduct && <ItemModal item={selectedProduct} />}

      {/* OrderReviewScreen (Mobile) */}
      {isOrderReviewOpen && (
        <div className="xl:hidden">
          <OrderReviewScreen
            items={detailedItems}
            onItemDelete={(idx) =>
              updateOrderItems((prev) =>
                prev.filter((p) => p.order_index !== idx),
              )
            }
            onItemEdit={(idx) => {
              const target = getOrderItemDetailed(idx, menuItems);
              if (!target) return;
              setEditingOrderItem(target);
              setIsOrderReviewOpen(false);
            }}
            onClose={() => setIsOrderReviewOpen(false)}
          />
        </div>
      )}

      {/* Finish Order Button (Opens bag on mobile) */}
      <div className="xl:hidden">
        {getOrderItems().length > 0 && (
          <FinishOrderButton onClick={() => setIsOrderReviewOpen(true)} />
        )}
      </div>

      {/* Menu */}
      <div>
        {/* Categories Listing */}
        <div
          ref={catNavbarRef}
          className="sticky w-full top-0 z-20 bg-background"
        >
          <nav
            ref={categoriesNavRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            className={`w-full h-min py-4 overflow-x-auto select-none scroll-auto [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${isDragging ? "" : "transition-[scroll-left] duration-300 ease-out"}`}
          >
            <ul className="w-max space-x-8 text-foreground-silence font-bold">
              {menuCategories.map((c) => (
                <li
                  key={c.category_id}
                  id={`nav-${c.slug}`}
                  className={`inline-block py-2 whitespace-nowrap ${selectedCategory === c.slug ? "text-foreground" : "text-foreground-silence"}`}
                >
                  <button
                    className="cursor-pointer"
                    onClick={() => handleCategoryClick(c.slug)}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Menu Items */}
        <div className="space-y-8">
          {menuCategories.map((c) => (
            <MenuCategoryItems
              key={c.category_id}
              categories={menuCategories}
              slug={c.slug}
              navbarHeight={navbarHeight}
            />
          ))}
        </div>
      </div>

      {/* Order Review Sidebar (Desktop) */}
      {
        <div className="hidden xl:block py-4 w-full max-w-sm h-dvh sticky top-0 self-start">
          <OrderReviewCard
            items={detailedItems}
            onItemDelete={(item) => setDeletingItem(item)}
            onItemEdit={(orderIndex) => {
              const target = getOrderItemDetailed(orderIndex, menuItems);
              if (!target) return;

              setEditingOrderItem(target);
              setIsOrderReviewOpen(false);
            }}
          />
        </div>
      }
    </main>
  );
}
