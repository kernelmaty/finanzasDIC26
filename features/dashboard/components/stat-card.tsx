import type { LucideIcon } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: number;
  icon: LucideIcon;
  tone?: "neutral" | "success" | "danger";
};

const tones = {
  neutral: "bg-slate-950 text-white",
  success: "bg-emerald-600 text-white",
  danger: "bg-rose-600 text-white",
};

export function StatCard({ icon: Icon, label, tone = "neutral", value }: StatCardProps) {
  return (
    <section className="rounded-lg border border-white/80 bg-white/80 p-5 shadow-soft backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-2xl font-semibold tracking-normal text-slate-950">
            {formatCurrency(value)}
          </p>
        </div>
        <span className={cn("grid size-10 place-items-center rounded-md", tones[tone])}>
          <Icon className="size-5" />
        </span>
      </div>
    </section>
  );
}
