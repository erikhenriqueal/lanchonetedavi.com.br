"use client";

import { useRef, useState, useEffect } from "react";

import { categories } from "@/sampleData";

import MenuCategoryItems from "./MenuCategoryItems";

export default function HomeMenu({
  onItemSelect
}: {
  onItemSelect: (itemId: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>(window.location.hash ? window.location.hash.substring(1) : categories[0].categoryId);


  // Calculate Navbar Height for Scroll Margin
  const catNavbarRef = useRef<HTMLDivElement>(null);
  const [navbarHeight, setNavbarHeight] = useState(0);

  useEffect(() => {
    if (catNavbarRef.current) {
      setNavbarHeight(catNavbarRef.current.offsetHeight);
    }
  }, []);


  // Categories Navbar Scroll Handling
  const categoriesNavRef = useRef<HTMLElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  useEffect(() => {
    const nav = categoriesNavRef.current;
    if (!nav) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;

      const isAtStart = nav.scrollLeft === 0;
      const isAtEnd = nav.scrollLeft + nav.clientWidth >= nav.scrollWidth;

      if ((e.deltaY > 0 && !isAtEnd) || (e.deltaY < 0 && !isAtStart)) {
        e.preventDefault();
        nav.scrollLeft += e.deltaY;
      }
    };

    nav.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      nav.removeEventListener("wheel", handleWheel);
    }
  }, []);
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!categoriesNavRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - categoriesNavRef.current.offsetLeft);
    setScrollLeft(categoriesNavRef.current.scrollLeft);
  };
  const handleMouseLeave = () => {
    setIsDragging(false);
  };
  const handleMouseUp = () => {
    setIsDragging(false);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !categoriesNavRef.current) return;

    e.preventDefault();

    const x = e.pageX - categoriesNavRef.current.offsetLeft;
    const walk = (x - startX) * 1;
    categoriesNavRef.current.scrollLeft = scrollLeft - walk;
  };

  const categoriesList = categories.map(c => ({ id: c.categoryId, label: c.label }));


  // Handling Orders

  return (
    <main className="w-full px-4 pb-40">
      {/* Menu */}
      <div>
        {/* Categories Listing */}
        <div ref={catNavbarRef} className="sticky w-full top-0 z-20 bg-background py-4">
          <nav
            ref={categoriesNavRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className="w-full h-min overflow-x-auto scroll-auto select-none [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="w-max space-x-8 text-foreground-silence font-bold">
              {categoriesList.map(c => (
                <li
                  key={c.id}
                  className={`inline-block py-2 whitespace-nowrap ${selectedCategory === c.id ? "text-foreground" : "text-foreground-silence"}`}
                >
                  <a href={`#${c.id}`} onClick={() => setSelectedCategory(c.id)}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Menu Items */}
        <div className="space-y-8">
          {
            categories.map(c =>
              <MenuCategoryItems
                key={c.categoryId}
                categoryId={c.categoryId}
                title={c.label}
                navbarHeight={navbarHeight}
                onItemSelect={onItemSelect}
              />
            )
          }
        </div>
      </div>
    </main>
  );
}