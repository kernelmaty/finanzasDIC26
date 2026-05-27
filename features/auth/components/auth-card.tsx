import Link from "next/link";
import type { ReactNode } from "react";

type AuthCardProps = {
  children: ReactNode;
  footerHref: string;
  footerLabel: string;
  footerText: string;
  title: string;
};

export function AuthCard({
  children,
  footerHref,
  footerLabel,
  footerText,
  title,
}: AuthCardProps) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-white/80 bg-white/85 p-6 shadow-soft backdrop-blur">
        <div className="mb-8">
          <div className="mb-5 grid size-11 place-items-center rounded-md bg-slate-950 text-base font-semibold text-white">
            F
          </div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Organiza tus ingresos, gastos y capacidad de ahorro desde un solo lugar.
          </p>
        </div>
        {children}
        <p className="mt-6 text-center text-sm text-slate-500">
          {footerText}{" "}
          <Link className="font-semibold text-primary hover:text-teal-700" href={footerHref}>
            {footerLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}
