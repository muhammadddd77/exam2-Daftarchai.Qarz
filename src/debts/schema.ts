import { z } from "zod";

export const debtSchema = z.object({
  name: z.string().trim().min(1, "Введите имя"),
  direction: z.string(),
  amount: z.coerce.number().min(0.01, "Введите сумму"),
  due_date: z.string(),
  folder_id: z.string(),
  description: z.string(),
});

export type DebtFormData = z.infer<typeof debtSchema>;
