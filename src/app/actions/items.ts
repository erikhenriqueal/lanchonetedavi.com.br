"use server";

import { createAdminClient } from "@/lib/supabase/server";
import { rawErr, rawOk } from "@/lib/api/response";
import { CreateMenuItemSchema, UpdateMenuItemSchema } from "@/lib/schemas/menu";
import { requireRoles } from "@/lib/api/auth";

export async function createItemAction(rawParams: unknown) {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const { data: fields, error: fieldsError } =
    CreateMenuItemSchema.safeParse(rawParams);

  if (fieldsError) {
    console.error("Validation error:", fieldsError);
    return rawErr("Informações inválidas para criação do item", 422);
  }

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("menu_items")
    .insert(fields)
    .select("*")
    .single();

  if (error) {
    console.error("Error creating menu item:", error);
    return rawErr("Falha ao criar item do menu", 500);
  }

  return rawOk(JSON.parse(JSON.stringify(data)), 201);
}

export async function updateItemAction(itemId: number, rawParams: unknown) {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const { data: fields, error: fieldsError } =
    UpdateMenuItemSchema.partial().safeParse(rawParams);

  if (fieldsError) {
    console.error("Validation error:", fieldsError);
    return rawErr("Informações inválidas para atualização do item", 422);
  }

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("menu_items")
    .update(fields)
    .eq("item_id", itemId)
    .select("*")
    .single();

  if (error) {
    console.error("Error updating menu item:", error);
    return rawErr("Falha ao atualizar item do menu", 500);
  }

  return rawOk(JSON.parse(JSON.stringify(data)), 200);
}

export async function deleteItemAction(itemId: number) {
  const { response } = await requireRoles("admin");
  if (response) return response;

  const supabaseAdmin = await createAdminClient();
  const { error } = await supabaseAdmin
    .from("menu_items")
    .delete()
    .eq("item_id", itemId);

  if (error) {
    console.error("Error deleting menu item:", error);
    return rawErr("Falha ao deletar item do menu", 500);
  }
  return rawOk({ deleted: true }, 200);
}
