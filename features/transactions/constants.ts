import type { TransactionCategory } from "@/features/transactions/types/transaction";

export const TRANSACTION_CATEGORIES: Record<TransactionCategory, string> = {
  FOOD: "Comida",
  TRANSPORT: "Transporte",
  STREAMING: "Streaming",
  UTILITIES: "Servicios",
  SHOPPING: "Compras",
  HEALTH: "Salud",
  OTHER: "Otros",
};
