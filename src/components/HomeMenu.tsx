"use client";

import { useRef, useState, useEffect } from "react";
import MenuCategoryItems from "./MenuCategoryItems";
import ImagePlaceholder from "./ImagePlaceholder";
import OrderItemDetails from "./OrderItemDetails";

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
      {/* Order Details Screen */}
      <div className="fixed z-9999 top-0 left-0 w-full h-full p-4 bg-[#00000080] flex items-center justify-center text-2xl font-bold text-foreground">
        <div className="w-full max-w-lg h-full flex flex-col p-4 space-y-4 bg-background rounded-3xl border-2 border-t-0 border-border shadow-lg overflow-hidden">
          {/* Header */}
          <div className="w-full h-16 bg-primary rounded-2xl border-2 border-primary-silence shadow-lg flex justify-center items-center">
            <span className="block text-xl font-bold text-white leading-tight">
              Detalhes do Pedido
            </span>
          </div>
          {/* Details */}
          <div className="w-full h-full max-h-full overflow-auto select-none space-y-4 [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {/* Items */}
            <div>
              <span className="block text-center text-2xl font-semibold text-foreground">
                Itens
              </span>
              <div className="w-full h-min max-h-full flex flex-col gap-4 py-4">

                <OrderItemDetails
                  label="O melhor lanche do mundo é esse aqui!"
                  price="R$19,00"
                  additionals={[
                    { label: "Cebola Caramelizada", price: "R$2,50" },
                    { label: "Cebola Caramelizada", price: "R$2,50" },
                    { label: "Cebola Caramelizada", price: "R$2,50" },
                  ]}
                  notes="Sem Picles"
                  totalPrice="R$19,00"
                />
                <OrderItemDetails
                  label="O melhor lanche do mundo é esse aqui!"
                  price="R$19,00"
                  additionals={[
                    { label: "Cebola Caramelizada", price: "R$2,50" }
                  ]}
                  notes="Sem Picles"
                  totalPrice="R$19,00"
                />
                <OrderItemDetails
                  label="O melhor lanche do mundo é esse aqui!"
                  price="R$19,00"
                  additionals={[
                    { label: "Cebola Caramelizada", price: "R$2,50" }
                  ]}
                  notes="Sem Picles"
                  totalPrice="R$19,00"
                />

              </div>
            </div>
            {/* User Details */}
            <div>
              <span className="block text-center text-2xl font-semibold text-foreground">
                Identidade
              </span>
              <div className="text-lg space-y-4 mt-4">
                <label
                  className="block w-full"
                  htmlFor="order-username-input"
                >
                  <span className="text-foreground-light">Seu nome</span>
                  <input
                    id="order-username-input"
                    className="w-full px-4 py-2 border-2 border-border rounded-2xl outline-none text-foreground-light"
                    type="text"
                    placeholder="Qual o seu nome?"
                  />
                </label>
                <label
                  className="block w-full"
                  htmlFor="order-phone-input"
                >
                  <span className="text-foreground-light">Seu telefone</span>
                  <input
                    id="order-phone-input"
                    className="w-full px-4 py-2 border-2 border-border rounded-2xl outline-none text-foreground-light"
                    type="tel"
                    placeholder="Telefone/WhatsApp?"
                  />
                </label>
              </div>
            </div>
            {/* Address */}
            <div>
              <span className="block text-center text-2xl font-semibold text-foreground">
                Endereço
              </span>
              <div className="text-lg space-y-4 mt-4">
                <label
                  className="block w-full"
                  htmlFor="order-address-input"
                >
                  <span className="text-foreground-light">Endereço</span>
                  <input
                    id="order-address-input"
                    className="w-full px-4 py-2 border-2 border-border rounded-2xl outline-none text-foreground-light"
                    type="text"
                    placeholder="Qual rua e número?"
                  />
                </label>
                <label
                  className="block w-full"
                  htmlFor="order-neighborhood-input"
                >
                  <span className="text-foreground-light">Bairro</span>
                  <input
                    id="order-neighborhood-input"
                    className="w-full px-4 py-2 border-2 border-border rounded-2xl outline-none text-foreground-light"
                    type="text"
                    placeholder="Qual bairro?"
                  />
                </label>
                <label
                  className="block w-full"
                  htmlFor="order-city-input"
                >
                  <span className="text-foreground-light">Cidade</span>
                  <input
                    id="order-city-input"
                    className="w-full px-4 py-2 border-2 border-border rounded-2xl outline-none text-foreground-light"
                    type="text"
                    placeholder="Qual cidade?"
                  />
                </label>
              </div>
            </div>
          </div>
          {/* Footer */}
          <div className="relative border-t-2 border-border pt-4 w-full flex items-center justify-between gap-4">
            <div>
              <span className="text-lg font-bold text-foreground-light float-right">{10} itens</span>
              <span className="text-lg font-bold text-foreground-light float-right">Total: R$25,00</span>
            </div>
            <button className="w-max py-4 px-6 bg-primary rounded-3xl border-2 border-primary-silence shadow-lg text-2xl font-bold text-white">
              Finalizar
            </button>
          </div>
        </div>
      </div>
      {/* Menu */}
      <div>
        {/* Categories Listing */}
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