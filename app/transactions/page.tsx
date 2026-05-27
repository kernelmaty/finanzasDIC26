import { AppShell } from "@/components/layout/app-shell";
import { TransactionForm } from "@/features/transactions/components/transaction-form";

export default function TransactionsPage() {
  return (
    <AppShell>
      <div className="grid gap-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">Movimientos</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Crea ingresos y gastos. La edicion y eliminacion se conectaran en la siguiente etapa.
          </p>
        </div>
        <TransactionForm />
      </div>
    </AppShell>
  );
}
