"use server";

import { createAdminClient } from "@/lib/supabase/server";
import { CreateOrderSchema, UpdateOrderSchema } from "@/lib/schemas/order";
import { rawOk, rawErr } from "@/lib/api/response";
import { MenuItem } from "@/lib/schemas/menu";
import { requireRoles } from "@/lib/api/auth";

export async function createOrderAction(rawParams: unknown) {
  const fields = CreateOrderSchema.safeParse(rawParams);
  if (!fields.success) return rawErr(fields.error.issues[0].message, 422);

  // TODO: Implement rate limiting?

  const supabaseAdmin = await createAdminClient();

  const { data: menuItems } = (await supabaseAdmin
    .from("menu_items")
    .select("item_id, additionals_choices, price")) as { data: MenuItem[] };

  const orderItems = fields.data.order_items;

  // TODO: Implement shipping tax calculation based on address
  const totalPrice = orderItems.reduce((total, item) => {
    const menuItem = menuItems?.find((mi) => mi.item_id === item.item_id);
    if (!menuItem) return total;
    const additionalsPrice =
      item.additionals?.reduce((adtTotal, adt) => {
        const adtChoice = menuItem.additionals_choices?.find(
          (ac) => ac.item_id === adt.item_id,
        );
        return adtTotal + (adtChoice ? adt.amount * adtChoice.price : 0);
      }, 0) || 0;
    return total + (menuItem.price + additionalsPrice) * item.amount;
  }, 0);

  const { data, error } = await supabaseAdmin.from("orders").insert({
    last_status: "pending",
    ...fields.data,
    order_items: orderItems,
    total_price: totalPrice,
  });

  if (error) {
    console.error("Error creating order:", error);
    return rawErr("Falha ao criar pedido", 500);
  }

  return rawOk(data, 201);
}

export async function updateOrderAction(orderId: number, rawParams: unknown) {
  const { response } = await requireRoles("employee", "admin");

  if (response) return response;

  const { data: fields, error: fieldsError } =
    UpdateOrderSchema.partial().safeParse(rawParams);

  if (fieldsError) {
    console.error("Validation error:", fieldsError);
    return rawErr("Informações inválidas para atualização do pedido", 422);
  }

  const supabaseAdmin = await createAdminClient();

  const { data, error } = await supabaseAdmin
    .from("orders")
    .update(fields)
    .eq("order_id", orderId)
    .select("*")
    .single();

  if (error) {
    console.error("Error updating order:", error);
    return rawErr("Falha ao atualizar pedido", 500);
  }

  return rawOk(data, 200);
}

export async function deleteOrderAction(orderId: number) {
  const { response } = await requireRoles("admin");
  if (response) return response;

  const supabaseAdmin = await createAdminClient();
  const { error } = await supabaseAdmin
    .from("orders")
    .delete()
    .eq("order_id", orderId);

  if (error) {
    console.error("Error deleting order:", error);
    return rawErr("Falha ao deletar pedido", 500);
  }
  return rawOk({ deleted: true }, 200);
}
