export interface MenuItem {
  itemId: string;
  label: string;
  description: string;
  price: number;
  additionalsChoices: { itemId: string; label: string; price: number }[];
}

export interface MenuCategory {
  categoryId: string;
  label: string;
  items: MenuItem[];
}

export const categories: MenuCategory[] = [
  {
    categoryId: "lanches-carne",
    label: "Lanches de Carne",
    items: [
      {
        itemId: "carne-x-burger",
        label: "X-Burger",
        description: "Hambúrguer artesanal, queijo e molho especial.",
        price: 19.9,
        additionalsChoices: [
          { itemId: "add-bacon", label: "Bacon", price: 4.0 },
          { itemId: "add-queijo", label: "Queijo extra", price: 3.0 },
          { itemId: "add-ovo", label: "Ovo", price: 2.5 },
        ],
      },
      {
        itemId: "carne-x-bacon",
        label: "X-Bacon",
        description:
          "Hambúrguer artesanal, queijo, bacon crocante e molho especial.",
        price: 25.9,
        additionalsChoices: [
          { itemId: "add-bacon-extra", label: "Bacon extra", price: 5.0 },
          { itemId: "add-cheddar", label: "Cheddar", price: 3.5 },
        ],
      },
      {
        itemId: "carne-x-egg",
        label: "X-Egg",
        description: "Hambúrguer artesanal, ovo, queijo e molho especial.",
        price: 23.9,
        additionalsChoices: [
          { itemId: "add-bacon", label: "Bacon", price: 4.0 },
          { itemId: "add-ovo-extra", label: "Ovo extra", price: 2.5 },
        ],
      },
    ],
  },
  {
    categoryId: "lanches-smash",
    label: "Lanches Linha Smash",
    items: [
      {
        itemId: "smash-classic",
        label: "Smash Classic",
        description: "2 smash burgers, queijo e pão selado na manteiga.",
        price: 22.9,
        additionalsChoices: [
          { itemId: "add-smash", label: "Hambúrguer extra", price: 6.0 },
          { itemId: "add-cheddar", label: "Cheddar", price: 3.5 },
        ],
      },
      {
        itemId: "smash-bacon",
        label: "Smash Bacon",
        description: "2 smash burgers, bacon crocante e queijo.",
        price: 26.9,
        additionalsChoices: [
          { itemId: "add-bacon-extra", label: "Bacon extra", price: 5.0 },
        ],
      },
    ],
  },
  {
    categoryId: "lanches-gourmet",
    label: "Lanches Gourmet",
    items: [
      {
        itemId: "gourmet-cheddar",
        label: "Cheddar Supreme",
        description:
          "Hambúrguer premium com cheddar cremoso e cebola caramelizada.",
        price: 32.9,
        additionalsChoices: [
          {
            itemId: "add-cebola",
            label: "Cebola caramelizada extra",
            price: 3.0,
          },
        ],
      },
      {
        itemId: "gourmet-brie",
        label: "Brie Especial",
        description: "Hambúrguer com queijo brie e geleia de pimenta.",
        price: 36.9,
        additionalsChoices: [
          { itemId: "add-brie", label: "Brie extra", price: 5.0 },
        ],
      },
    ],
  },
  {
    categoryId: "lanches-calabresa",
    label: "Lanches de Calabresa",
    items: [
      {
        itemId: "calabresa-simples",
        label: "Calabresa Simples",
        description: "Pão, calabresa fatiada e vinagrete.",
        price: 18.9,
        additionalsChoices: [
          { itemId: "add-queijo", label: "Queijo", price: 3.0 },
        ],
      },
      {
        itemId: "calabresa-cheddar",
        label: "Calabresa Cheddar",
        description: "Calabresa acebolada com cheddar cremoso.",
        price: 22.9,
        additionalsChoices: [
          { itemId: "add-cheddar", label: "Cheddar extra", price: 3.5 },
        ],
      },
    ],
  },
  {
    categoryId: "vegano",
    label: "Vegano",
    items: [
      {
        itemId: "vegano-burger",
        label: "Burger Vegano",
        description: "Hambúrguer vegetal, alface, tomate e molho vegano.",
        price: 24.9,
        additionalsChoices: [
          { itemId: "add-vegan-cheese", label: "Queijo vegano", price: 4.0 },
        ],
      },
    ],
  },
  {
    categoryId: "lanches-frango",
    label: "Lanches de Frango",
    items: [
      {
        itemId: "frango-crispy",
        label: "Frango Crispy",
        description: "Frango empanado crocante, queijo e molho.",
        price: 23.9,
        additionalsChoices: [
          { itemId: "add-cheddar", label: "Cheddar", price: 3.5 },
        ],
      },
      {
        itemId: "frango-bacon",
        label: "Frango com Bacon",
        description: "Filé de frango grelhado com bacon e queijo.",
        price: 26.9,
        additionalsChoices: [
          { itemId: "add-bacon", label: "Bacon extra", price: 5.0 },
        ],
      },
    ],
  },
  {
    categoryId: "hot-dogs",
    label: "Hot-Dogs",
    items: [
      {
        itemId: "dog-simples",
        label: "Hot Dog Simples",
        description: "Salsicha, molho, milho e batata palha.",
        price: 12.9,
        additionalsChoices: [
          { itemId: "add-purê", label: "Purê", price: 3.0 },
          { itemId: "add-bacon", label: "Bacon", price: 4.0 },
        ],
      },
      {
        itemId: "dog-duplo",
        label: "Hot Dog Duplo",
        description: "Duas salsichas com molho completo.",
        price: 16.9,
        additionalsChoices: [
          { itemId: "add-cheddar", label: "Cheddar", price: 3.5 },
        ],
      },
    ],
  },
  {
    categoryId: "barcas",
    label: "Barcas",
    items: [
      {
        itemId: "barca-mista",
        label: "Barca Mista",
        description: "Mix de carnes, frango e fritas.",
        price: 49.9,
        additionalsChoices: [
          { itemId: "add-fritas", label: "Fritas extra", price: 10.0 },
        ],
      },
    ],
  },
  {
    categoryId: "combos",
    label: "Combos",
    items: [
      {
        itemId: "combo-burger",
        label: "Combo Burger",
        description: "X-Burger + fritas + refrigerante.",
        price: 29.9,
        additionalsChoices: [
          { itemId: "upgrade-refri", label: "Refrigerante 600ml", price: 3.0 },
        ],
      },
    ],
  },
  {
    categoryId: "porcoes",
    label: "Porções",
    items: [
      {
        itemId: "porcao-fritas",
        label: "Batata Frita",
        description: "Porção de batatas crocantes.",
        price: 15.9,
        additionalsChoices: [
          { itemId: "add-cheddar-bacon", label: "Cheddar e bacon", price: 6.0 },
        ],
      },
      {
        itemId: "porcao-calabresa",
        label: "Calabresa Acebolada",
        description: "Calabresa acebolada na chapa.",
        price: 22.9,
        additionalsChoices: [
          { itemId: "add-pao", label: "Pão extra", price: 2.0 },
        ],
      },
    ],
  },
  {
    categoryId: "sobremesas",
    label: "Sobremesas",
    items: [
      {
        itemId: "sobremesa-brownie",
        label: "Brownie",
        description: "Brownie de chocolate com calda.",
        price: 12.9,
        additionalsChoices: [
          { itemId: "add-sorvete", label: "Bola de sorvete", price: 5.0 },
        ],
      },
    ],
  },
  {
    categoryId: "bebidas",
    label: "Bebidas",
    items: [
      {
        itemId: "bebida-refri-lata",
        label: "Refrigerante Lata",
        description: "350ml gelado.",
        price: 6.9,
        additionalsChoices: [],
      },
      {
        itemId: "bebida-suco",
        label: "Suco Natural",
        description: "Suco natural de frutas.",
        price: 8.9,
        additionalsChoices: [
          { itemId: "add-acucar", label: "Adicionar açúcar", price: 0 },
        ],
      },
    ],
  },
];

export function getMenuItems() {
  return categories.flatMap((category) => category.items);
}

export function getMenuItemById(itemId: string): MenuItem | undefined {
  return getMenuItems().find((item) => item.itemId === itemId);
}



export interface OrderItem extends MenuItem {
  additionals?: {
    itemId: string;
    label: string;
    amount: string;
    price: number;
  }[];
  notes?: string;
  totalPrice: number;
}
