"use client";

import { ValidatorForm, ValidatorInput } from "@/components/ui/FormContext";
import { z } from "zod";

const passwordType = z
  .string()
  .min(6, "Sua senha deve conter ao menos 6 caracteres")
  .max(32, "Sua senha deve conter no máximo 32 caracteres")
  .regex(/\S/, "A senha não pode conter espaços")
  .regex(/[A-Z]/, "Sua senha deve conter ao menos uma letra maiúscula")
  .regex(/[a-z]/, "Sua senha deve conter ao menos uma letra minúscula")
  .regex(/[0-9]/, "Sua senha deve conter ao menos um número")
  .regex(/[^a-zA-Z0-9]/, "Sua senha deve conter ao menos um caracter especial");

const RegisterFormSchema = z
  .object({
    fullname: z
      .string()
      .min(4, "O nome deve conter ao menos 4 letras")
      .max(48, "O nome não deve ultrapassar 48 letras")
      .regex(/^[\p{Letter}\s\-.']+$/mu, "Um nome só pode conter letras"),
    username: z
      .string()
      .min(4, "O usuário deve conter ao menos 4 letras")
      .max(24, "O usuário não deve ultrapassar 24 letras")
      .regex(
        /^[a-zA-Z0-9\-_.]+$/,
        "O usuáro deve conter apenas letras, números, hífens (-), underlines (_) ou pontos (.)",
      ),
    email: z.email("E-mail inválido"),
    phone: z.number(),
    password: passwordType,
    password2: passwordType,
  })
  .refine((data) => data.password === data.password2, {
    error: "As senhas devem ser iguais",
    path: ["password2"],
  });

export default function Home() {
  return (
    <div className="px-4 mt-4">
      <ValidatorForm
        onSubmit={(ev) => {
          ev.preventDefault();
          console.log(ev.currentTarget);
        }}
        schema={RegisterFormSchema}
      >
        <label htmlFor="fullname">
          <span>Nome Completo</span>
          <ValidatorInput
            required
            name="fullname"
            id="fullname"
            className="block w-48 p-2 rounded-lg border-2 border-background-light"
          />
        </label>
        <label htmlFor="username">
          <span>Nome de Usuário</span>
          <ValidatorInput
            name="username"
            id="username"
            className="block w-48 p-2 rounded-lg border-2 border-background-light"
          />
        </label>
        <label htmlFor="email">
          <span>E-mail</span>
          <ValidatorInput
            name="email"
            id="email"
            className="block w-48 p-2 rounded-lg border-2 border-background-light"
          />
        </label>
        <label htmlFor="phone">
          <span>Telefone</span>
          <ValidatorInput
            name="phone"
            id="phone"
            type="number"
            className="block w-48 p-2 rounded-lg border-2 border-background-light"
          />
        </label>
        <label htmlFor="password">
          <span>Senha</span>
          <ValidatorInput
            name="password"
            id="password"
            className="block w-48 p-2 rounded-lg border-2 border-background-light"
          />
        </label>
        <label htmlFor="password2">
          <span>Repita a Senha</span>
          <ValidatorInput
            name="password2"
            id="password2"
            className="block w-48 p-2 rounded-lg border-2 border-background-light"
          />
        </label>
        <button type="submit">Submit</button>
      </ValidatorForm>
    </div>
  );
}
