"use server";

import { createAdminClient } from "@/lib/supabase/server";
import { rawErr, rawOk } from "@/lib/api/response";
import {
  CreateMenuCategorySchema,
  UpdateMenuCategorySchema,
} from "@/lib/schemas/menu";
import { requireRoles } from "@/lib/api/auth";

export async function createCategoryAction(rawParams: unknown) {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const { data: fields, error: fieldsError } =
    CreateMenuCategorySchema.safeParse(rawParams);

  if (fieldsError) {
    console.error("Validation error:", fieldsError);
    return rawErr("Informações inválidas para criação da categoria", 422);
  }

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("menu_categories")
    .insert(fields)
    .select("*")
    .single();

  if (error) {
    console.error("Error creating menu category:", error);
    return rawErr("Falha ao criar categoria do menu", 500);
  }

  return rawOk(JSON.parse(JSON.stringify(data)), 201);
}

export async function updateCategoryAction(
  categoryId: number,
  rawParams: unknown,
) {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const { data: fields, error: fieldsError } =
    UpdateMenuCategorySchema.partial().safeParse(rawParams);

  if (fieldsError) {
    console.error("Validation error:", fieldsError);
    return rawErr("Informações inválidas para atualização da categoria", 422);
  }

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("menu_categories")
    .update(fields)
    .eq("category_id", categoryId)
    .select("*")
    .single();

  if (error) {
    console.error("Error updating menu category:", error);
    return rawErr("Falha ao atualizar categoria do menu", 500);
  }

  return rawOk(JSON.parse(JSON.stringify(data)), 200);
}

export async function deleteCategoryAction(categoryId: number) {
  const { response } = await requireRoles("admin");
  if (response) return response;

  const supabaseAdmin = await createAdminClient();
  const { error } = await supabaseAdmin
    .from("menu_categories")
    .delete()
    .eq("category_id", categoryId);

  if (error) {
    console.error("Error deleting menu category:", error);
    return rawErr("Falha ao deletar categoria do menu", 500);
  }
  return rawOk({ deleted: true }, 200);
}
