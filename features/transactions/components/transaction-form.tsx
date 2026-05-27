"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TRANSACTION_CATEGORIES } from "@/features/transactions/constants";

export function TransactionForm() {
  return (
    <form className="grid gap-4 rounded-lg border border-border bg-white p-5 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Descripcion" name="description" placeholder="Ej: Supermercado" />
        <Input label="Monto" min="0" name="amount" placeholder="0" step="0.01" type="number" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Tipo
          <select className="h-11 rounded-md border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-teal-600/15" name="type">
            <option value="EXPENSE">Gasto</option>
            <option value="INCOME">Ingreso</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Categoria
          <select className="h-11 rounded-md border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-teal-600/15" name="category">
            {Object.entries(TRANSACTION_CATEGORIES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Button className="w-full sm:w-fit" type="submit">
        <Plus className="size-4" />
        Crear movimiento
      </Button>
    </form>
  );
}
