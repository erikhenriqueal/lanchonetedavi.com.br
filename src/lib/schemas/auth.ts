import { z } from "zod";
import { fields } from "../validation/fields";

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(6, "Senha muito curta"),
});

export const UserSchema = z.object({
  name: fields.name,
  email: z.email(),
  role: fields.role,
  password: z.string().min(6, "Senha muito curta"),
});

export const UpdateUserSchema = UserSchema.partial();

export type LoginInput = z.infer<typeof LoginSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
