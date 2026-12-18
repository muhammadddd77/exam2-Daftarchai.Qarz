import { z } from "zod"

export const debtSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(120, "Имя слишком длинное"),
  direction: z.string(),
  amount: z.coerce.number("Введите сумму").min(0.01, "Введите сумму").max(1000000000, "Сумма слишком большая"),
  currency: z.string(),
  description: z.string(),
  due_date: z.string(),
})
