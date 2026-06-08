"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, X } from "lucide-react";

import { searchItems, type SearchResult } from "@/lib/search";
import { MenuItem } from "@/lib/schemas/menu";
import { formatBRLCents } from "@/lib/number";

import { ImagePlaceholder } from "./ui/ImagePlaceholder";

export interface HomeHeaderProps {
  title: string;
  description: string;
  menuItems: MenuItem[];
}

export default function HomeHeader({
  title,
  description,
  menuItems,
}: HomeHeaderProps) {
  const router = useRouter();

  const [query, setQuery] = useState<string>("");
  const [searchedItems, setSearchedItems] = useState<SearchResult<MenuItem>[]>(
    [],
  );

  const handleSearch = (query: string) => {
    const results = searchItems(menuItems, query).filter((r) => r._score > 0.5);
    setSearchedItems(results);
  };

  const handleItemClick = (slug: string) => {
    router.push(`/?produto=${slug}`);
    setQuery("");
    setSearchedItems([]);
  };

  return (
    <>
      <div className={`absolute top-0 left-0 z-0 w-full h-64 bg-background`}>
        <div className="absolute top-0 left-0 w-full h-full bg-[#00000050]"></div>
        <ImagePlaceholder color="#aaa" />
      </div>
      <header className="mb-6 relative z-30">
        {/* Background */}
        <div className="relative mt-12 left-0 z-10 w-full max-w-xl mx-auto px-4">
          {/* Avatar */}
          <div className="w-32 h-32 mx-auto translate-y-1/4 bg-background rounded-full border-[1] border-border z-10">
            <ImagePlaceholder color="#aaa" />
          </div>
          {/* Card */}
          <div className="w-full py-8 bg-background rounded-3xl border-[1] border-border shadow-lg">
            <div>
              <h1 className="text-xl font-bold text-center text-foreground">
                {title}
              </h1>
              <span className="block text-sm font-bold text-center text-foreground-light">
                {description}
              </span>
            </div>
          </div>
          {/* Search */}
          <label
            htmlFor="menu-search-input"
            className="w-full flex flex-row justify-between items-center mt-4 px-4 py-2 bg-background border-2 border-border rounded-3xl shadow-lg text-lg text-foreground focus-within:border-foreground-silence"
          >
            <input
              autoComplete="one-time-code"
              id="menu-search-input"
              className="w-full outline-none"
              type="text"
              placeholder="Pesquisar itens do menu..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                handleSearch(e.target.value);
              }}
              onFocus={(e) => handleSearch(e.target.value)}
            />
            {query.length > 0 ? (
              <button
                className="cursor-pointer"
                onClick={() => {
                  setQuery("");
                  handleSearch("");
                }}
              >
                <X />
              </button>
            ) : null}
            <Search className="float-left" />
          </label>
          {/* Search Results */}
          {searchedItems.length > 0 && (
            <div className="absolute top-full left-0 w-full mt-2 bg-background border-2 border-border rounded-3xl shadow-lg p-4 z-999">
              <ul>
                {searchedItems.map((item, index) => (
                  <li
                    key={index}
                    className="py-2 border-b border-border"
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    <a
                      className="block cursor-pointer"
                      onClick={() => handleItemClick(item.slug)}
                    >
                      <span className="font-bold">{item.label}</span>
                      <p className="text-sm text-foreground-light">
                        {item.description}
                      </p>
                      <p className="text-lg font-bold">
                        {formatBRLCents(item.price)}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
