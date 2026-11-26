"use client";

import { formatRupiah } from "@/lib/format";

interface SummaryCardsProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
  periodLabel: string;
}

export function SummaryCards({
  balance,
  totalIncome,
  totalExpense,
  periodLabel,
}: SummaryCardsProps) {
  return (
    <section aria-label="Ringkasan Keuangan" className="space-y-3">
      <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
            Saldo ({periodLabel})
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              balance >= 0
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-rose-500/20 text-rose-300"
            }`}
          >
            {balance >= 0 ? "Surplus" : "Defisit"}
          </span>
        </div>
        <p
          className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
            balance < 0 ? "text-rose-300" : "text-white"
          }`}
        >
          {formatRupiah(balance)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 17a.75.75 0 0 1-.75-.75V5.612L5.29 9.77a.75.75 0 0 1-1.08-1.04l5.25-5.5a.75.75 0 0 1 1.08 0l5.25 5.5a.75.75 0 1 1-1.08 1.04l-3.96-4.158V16.25A.75.75 0 0 1 10 17Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <span className="text-xs font-medium text-emerald-800">
              Total Pemasukan
            </span>
          </div>
          <p className="mt-2.5 truncate text-base font-bold text-emerald-700 sm:text-lg">
            {formatRupiah(totalIncome)}
          </p>
        </div>

        <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <span className="text-xs font-medium text-rose-800">
              Total Pengeluaran
            </span>
          </div>
          <p className="mt-2.5 truncate text-base font-bold text-rose-700 sm:text-lg">
            {formatRupiah(totalExpense)}
          </p>
        </div>
      </div>
    </section>
  );
}
