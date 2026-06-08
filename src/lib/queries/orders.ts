import "server-only";

import { requireRoles } from "../api/auth";
import { type Order } from "../schemas/order";
import { createAdminClient } from "../supabase/server";

export async function listAll() {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []) as unknown as Order[];
}

export async function get(orderId: number) {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("orders")
    .select("*")
    .eq("order_id", orderId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data as unknown as Order | null;
}
