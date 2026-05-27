import { z } from "zod";

export const transactionSchema = z.object({
  amount: z.coerce.number().positive(),
  category: z.enum([
    "FOOD",
    "TRANSPORT",
    "STREAMING",
    "UTILITIES",
    "SHOPPING",
    "HEALTH",
    "OTHER",
  ]),
  description: z.string().min(2).max(120),
  occurredAt: z.coerce.date(),
  type: z.enum(["INCOME", "EXPENSE"]),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
