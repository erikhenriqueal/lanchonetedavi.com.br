import { z } from "zod";

export const fields = {
  id: z.number().int().positive("ID inválido"),
  name: z
    .string()
    .min(2, "Nome muito curto")
    .max(100, "Nome muito longo")
    .trim(),
  prettyPhone: z
    .string()
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Telefone inválido"),
  phone: z.string().regex(/^\d{10,11}$/, "Telefone inválido"),
  label: z.string().min(1).trim(),
  slug: z
    .string()
    .regex(
      /^[a-z0-9-]{1,}$/,
      "Slug inválido (apenas letras minúsculas, números e hífens)",
    ),
  description: z.string().min(1),
  price: z
    .number()
    .int("Preço deve ser um número inteiro")
    .positive("Preço deve ser positivo"),
  notes: z.string().max(200, "Observação muito longa").trim().optional(),
  orderStatus: z.enum(["pending", "preparing", "shipping", "delivered"]),
  role: z.enum(["admin", "employee"]),
};
