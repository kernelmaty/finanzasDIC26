import { Banknote, CreditCard, PiggyBank, TrendingDown } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { TransactionList } from "@/features/transactions/components/transaction-list";
import type { Transaction } from "@/features/transactions/types/transaction";

const transactions: Transaction[] = [
  {
    id: "1",
    amount: 520000,
    category: "OTHER",
    description: "Sueldo",
    occurredAt: "2026-05-20",
    type: "INCOME",
  },
  {
    id: "2",
    amount: 48600,
    category: "FOOD",
    description: "Supermercado",
    occurredAt: "2026-05-21",
    type: "EXPENSE",
  },
  {
    id: "3",
    amount: 12900,
    category: "STREAMING",
    description: "Streaming",
    occurredAt: "2026-05-22",
    type: "EXPENSE",
  },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="grid gap-6">
        <section className="flex flex-col justify-between gap-4 rounded-lg bg-slate-950 p-6 text-white shadow-soft md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-teal-200">Balance disponible</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal">$458.500</h1>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-300">
            Vista inicial del MVP. Luego estos valores vendran desde PostgreSQL con Supabase Auth.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Banknote} label="Balance total" value={458500} />
          <StatCard icon={PiggyBank} label="Total ingresos" tone="success" value={520000} />
          <StatCard icon={TrendingDown} label="Total gastos" tone="danger" value={61500} />
          <StatCard icon={CreditCard} label="Dinero restante" value={458500} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold tracking-normal">Ultimos movimientos</h2>
            </div>
            <TransactionList transactions={transactions} />
          </div>
          <aside className="rounded-lg border border-border bg-white p-5 shadow-soft" id="stats">
            <h2 className="text-lg font-semibold tracking-normal">Resumen mensual</h2>
            <div className="mt-5 grid gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Comida</span>
                <span className="font-semibold">$48.600</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-4/5 rounded-full bg-rose-500" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Streaming</span>
                <span className="font-semibold">$12.900</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-1/4 rounded-full bg-teal-500" />
              </div>
            </div>
          </aside>
        </section>
      </div>
    </AppShell>
  );
}
