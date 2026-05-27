export type TransactionType = "INCOME" | "EXPENSE";

export type TransactionCategory =
  | "FOOD"
  | "TRANSPORT"
  | "STREAMING"
  | "UTILITIES"
  | "SHOPPING"
  | "HEALTH"
  | "OTHER";

export type Transaction = {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  description: string;
  occurredAt: string;
};
