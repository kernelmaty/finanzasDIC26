import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { TRANSACTION_CATEGORIES } from "@/features/transactions/constants";
import type { Transaction } from "@/features/transactions/types/transaction";
import { cn, formatCurrency } from "@/lib/utils";

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white">
      {transactions.map((transaction) => {
        const isIncome = transaction.type === "INCOME";
        const Icon = isIncome ? ArrowDownLeft : ArrowUpRight;

        return (
          <article
            className="flex items-center justify-between gap-4 border-b border-border p-4 last:border-b-0"
            key={transaction.id}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-md",
                  isIncome ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700",
                )}
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">
                  {transaction.description}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {TRANSACTION_CATEGORIES[transaction.category]}
                </p>
              </div>
            </div>
            <p
              className={cn(
                "shrink-0 text-sm font-semibold",
                isIncome ? "text-emerald-700" : "text-rose-700",
              )}
            >
              {isIncome ? "+" : "-"}
              {formatCurrency(transaction.amount)}
            </p>
          </article>
        );
      })}
    </div>
  );
}
