"use client";

import { useRef, useState, useEffect } from "react";
import MenuCategoryItems from "./MenuCategoryItems";

export default function HomeMenu() {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);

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

  const categories = [
    "Lanches",
    "Lanches de Carne",
    "Lanches Linha Smash",
    "Lanches Gourmet",
    "Lanches de Calabresa",
    "Vegano",
    "Lanches de Frango",
    "Hot-Dogs",
    "Barcas",
    "Combos",
    "Porções",
    "Sobremesas",
    "Bebidas",
    "Frango Assado"
  ];

  return (
    <main className="w-full px-4">
      <div>
        {/* Categories */}
        <div className="w-full">
          <nav
            ref={categoriesNavRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className="w-full h-min overflow-x-auto scroll-auto select-none [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="w-max space-x-8 text-foreground-silence font-bold">
              {categories.map((category, i) => (
                <li
                  key={category}
                  className={`inline-block py-2 cursor-pointer whitespace-nowrap ${selectedCategory === i ? "text-foreground" : "text-foreground-silence"}`}
                  onClick={() => setSelectedCategory(i)}
                >
                  {category}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* Menu Items */}
        <MenuCategoryItems title={categories[selectedCategory]} />
      </div>
    </main>
  );
}