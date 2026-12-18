import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Введите правильный email"),
  password: z.string().min(1, "Введите пароль"),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Введите имя"),
    email: z.email("Введите правильный email"),
    password: z.string().min(6, "Минимум 6 символов"),
    confirmPassword: z.string(),
  })
  .refine((user) => user.password === user.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });
