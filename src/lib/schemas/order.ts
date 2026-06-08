import { z } from "zod";
import { fields } from "../validation/fields";

const OrderAdditionalSchema = z.object({
  item_id: fields.id,
  amount: z.number().int().min(1, "A quantia mínima é 1").max(9),
});

export const OrderItemSchema = z.object({
  order_index: z.number().int().positive(),
  item_id: fields.id,
  amount: z.number().min(1, "A quantia mínima é 1"),
  additionals: z.array(OrderAdditionalSchema).optional(),
  notes: fields.notes,
});

export const AddressSchema = z.object({
  cep: z
    .string()
    .regex(/^\d{5}-\d{3}$/, "CEP inválido")
    .optional()
    .or(z.literal("")),
  street: z.string().min(1, "Rua obrigatória").trim(),
  neighborhood: z.string().min(1, "Bairro obrigatório").trim(),
  city: z.string().min(1, "Cidade obrigatória").trim(),
  number: z.string().min(1, "Número obrigatório").trim(),
  addr2: z.string().trim().optional(),
});

export const CreateOrderSchema = z.object({
  customer_name: fields.name,
  customer_phone: fields.phone,
  address: AddressSchema,
  order_items: z
    .array(OrderItemSchema, "Itens do pedido inválidos")
    .min(1, "Adicione pelo menos um item ao seu pedido"),
  shipping_tax: fields.price,
});

export const StatusLogSchema = z.object({
  status: fields.orderStatus,
  timestamp: z.iso.datetime(),
  notes: fields.notes,
});

export const OrderSchema = z.object({
  order_id: z.number().int(),
  created_at: z.iso.datetime(),
  last_status: fields.orderStatus,
  status_logs: z.array(StatusLogSchema).default([]),
  customer_name: fields.name,
  customer_phone: fields.phone,
  address: AddressSchema,
  order_items: z.array(OrderItemSchema).default([]),
  total_price: fields.price,
  shipping_tax: fields.price,
});

export const UpdateOrderSchema = z.object({
  status: fields.orderStatus,
  notes: fields.notes,
  address: AddressSchema.partial(),
  order_items: z.array(OrderItemSchema),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
export type UpdateOrderInput = z.infer<typeof UpdateOrderSchema>;
export type AddressInput = z.infer<typeof AddressSchema>;
export type OrderAdditionalInput = z.infer<typeof OrderAdditionalSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type StatusLog = z.infer<typeof StatusLogSchema>;
