import "server-only";

import { createClient } from "../supabase/client";
import { ITEMS_PUBLIC_KEYS, MenuItem } from "../schemas/menu";

export async function listMenuItems() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_items")
    .select(ITEMS_PUBLIC_KEYS);

  if (error) throw error;

  return data as unknown as MenuItem[];
}

export async function getMenuItem(itemId: number) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_items")
    .select(ITEMS_PUBLIC_KEYS)
    .eq("item_id", itemId)
    .single();

  if (error) throw error;

  return data as unknown as MenuItem | null;
}

export async function getMenuItemSlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_items")
    .select(ITEMS_PUBLIC_KEYS)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return data as unknown as MenuItem | null;
}
