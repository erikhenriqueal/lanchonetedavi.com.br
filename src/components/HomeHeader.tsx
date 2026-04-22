import { Search } from "lucide-react";

import ImagePlaceholder from "./ImagePlaceholder";

export interface HomeHeaderProps {
  title: string;
  description: string;
}

export default function HomeHeader({ title, description }: HomeHeaderProps) {
  return (
    <header className="mb-2">
      {/* Background */}
      <div className={`absolute top-0 left-0 z-0 w-full h-64 bg-background`}>
        <div className="absolute top-0 left-0 w-full h-full bg-[#00000050]"></div>
        <ImagePlaceholder color="#aaa" />
      </div>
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
        <label htmlFor="menu-search-input" className="w-full flex flex-row justify-between items-center mt-4 px-4 py-2 bg-background border-2 border-border rounded-3xl shadow-lg text-lg text-foreground">
          <input
            id="menu-search-input"
            className="w-full outline-none"
            type="text"
            placeholder="Pesquisar itens do menu..."
          />
          <Search className="float-left cursor-pointer" />
        </label>
      </div>
    </header>
  );
}