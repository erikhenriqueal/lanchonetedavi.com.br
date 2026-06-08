import "server-only";

import { createClient } from "../supabase/client";
import {
  CATEGORIES_PUBLIC_KEYS,
  ITEMS_PUBLIC_KEYS,
  type MenuCategory,
} from "../schemas/menu";

// Categories and items (includes `menu_items`)

export async function listCategoriesItems() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_categories")
    .select(`${CATEGORIES_PUBLIC_KEYS}, menu_items (${ITEMS_PUBLIC_KEYS})`);

  if (error) throw error;

  return data as unknown as MenuCategory[];
}

export async function getCategoriesItems(categoryId: number) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_categories")
    .select(`${CATEGORIES_PUBLIC_KEYS}, menu_items (${ITEMS_PUBLIC_KEYS})`)
    .eq("category_id", categoryId)
    .single();

  if (error) throw error;

  return data as unknown as MenuCategory | null;
}

export async function getCategoriesItemsSlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_categories")
    .select(`${CATEGORIES_PUBLIC_KEYS}, menu_items (${ITEMS_PUBLIC_KEYS})`)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return data as unknown as MenuCategory | null;
}

// Categories Only (without `menu_items`)

export async function listCategories() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_categories")
    .select(CATEGORIES_PUBLIC_KEYS);

  if (error) throw error;

  return data as unknown as Omit<MenuCategory, "menu_items">[];
}

export async function getCategory(categoryId: number) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_categories")
    .select(CATEGORIES_PUBLIC_KEYS)
    .eq("category_id", categoryId)
    .single();

  if (error) throw error;

  return data as unknown as Omit<MenuCategory, "menu_items"> | null;
}

export async function getCategorySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_categories")
    .select(CATEGORIES_PUBLIC_KEYS)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return data as unknown as Omit<MenuCategory, "menu_items"> | null;
}
