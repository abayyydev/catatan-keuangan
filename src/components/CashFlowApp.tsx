"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Transaction, TransactionInput } from "@/types/cashflow";
import {
  formatMonthIndo,
  getMonthKey,
  getTodayDateString,
} from "@/lib/format";
import { loadTransactions, saveTransactions } from "@/lib/storage";
import { SummaryCards } from "@/components/SummaryCards";
import { TransactionList } from "@/components/TransactionList";
import { TransactionFormModal } from "@/components/TransactionFormModal";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";

const ALL_MONTHS = "semua";
const emptySubscribe = () => () => {};

function createTransactionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function CashFlowApp() {
  const isLoaded = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadTransactions()
  );
  const [selectedMonth, setSelectedMonth] = useState<string>(ALL_MONTHS);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [deletingTx, setDeletingTx] = useState<Transaction | null>(null);

  const updateTransactions = (next: Transaction[]) => {
    setTransactions(next);
    saveTransactions(next);
  };

  const availableMonths = useMemo(() => {
    if (!isLoaded) return [];
    const monthSet = new Set<string>([getMonthKey(getTodayDateString())]);
    for (const tx of transactions) {
      monthSet.add(getMonthKey(tx.date));
    }
    return Array.from(monthSet).sort((a, b) => b.localeCompare(a));
  }, [isLoaded, transactions]);

  const filteredTransactions = useMemo(() => {
    const list =
      selectedMonth === ALL_MONTHS
        ? transactions
        : transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth);

    return [...list].sort(
      (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt
    );
  }, [transactions, selectedMonth]);

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const tx of filteredTransactions) {
      if (tx.type === "pemasukan") {
        income += tx.amount;
      } else {
        expense += tx.amount;
      }
    }
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [filteredTransactions]);

  const periodLabel =
    selectedMonth === ALL_MONTHS
      ? "Semua Bulan"
      : formatMonthIndo(selectedMonth);

  const handleOpenAdd = () => {
    setEditingTx(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setIsFormOpen(true);
  };

  const handleSaveTransaction = (input: TransactionInput) => {
    if (editingTx) {
      const updated = transactions.map((tx) =>
        tx.id === editingTx.id ? { ...tx, ...input } : tx
      );
      updateTransactions(updated);
    } else {
      const newTx: Transaction = {
        ...input,
        id: createTransactionId(),
        createdAt: Date.now(),
      };
      updateTransactions([newTx, ...transactions]);
    }
    setIsFormOpen(false);
    setEditingTx(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingTx) return;
    const remaining = transactions.filter((tx) => tx.id !== deletingTx.id);
    updateTransactions(remaining);
    setDeletingTx(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 sm:pb-12">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-3.5">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Cash Flow
            </h1>
            <p className="text-xs text-slate-500">
              Pencatat Pemasukan &amp; Pengeluaran
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99] sm:inline-flex"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
            </svg>
            Tambah Transaksi
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-xl space-y-5 px-4 pt-5">
        {!isLoaded ? (
          <div className="space-y-3" aria-label="Memuat data">
            <div className="h-28 animate-pulse rounded-2xl bg-slate-200" />
            <div className="grid grid-cols-2 gap-3">
              <div className="h-24 animate-pulse rounded-2xl bg-slate-200" />
              <div className="h-24 animate-pulse rounded-2xl bg-slate-200" />
            </div>
          </div>
        ) : (
          <>
            <SummaryCards
              balance={balance}
              totalIncome={totalIncome}
              totalExpense={totalExpense}
              periodLabel={periodLabel}
            />

            <section
              aria-label="Filter dan Daftar Transaksi"
              className="space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-slate-900">
                  Riwayat Transaksi{" "}
                  <span className="text-sm font-normal text-slate-500">
                    ({filteredTransactions.length})
                  </span>
                </h2>

                <div className="flex items-center gap-2">
                  <label htmlFor="month-filter" className="sr-only">
                    Filter berdasarkan bulan
                  </label>
                  <select
                    id="month-filter"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                  >
                    <option value={ALL_MONTHS}>Semua Bulan</option>
                    {availableMonths.map((monthKey) => (
                      <option key={monthKey} value={monthKey}>
                        {formatMonthIndo(monthKey)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <TransactionList
                transactions={filteredTransactions}
                hasAnyTransactions={transactions.length > 0}
                onEdit={handleOpenEdit}
                onDelete={setDeletingTx}
                onAddFirst={handleOpenAdd}
              />
            </section>
          </>
        )}
      </main>

      {/* Tombol Mengambang Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 p-3 backdrop-blur-md sm:hidden">
        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 text-base font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.99]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
          Tambah Transaksi
        </button>
      </div>

      {isFormOpen && (
        <TransactionFormModal
          initialData={editingTx}
          onSave={handleSaveTransaction}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTx(null);
          }}
        />
      )}

      {deletingTx && (
        <DeleteConfirmModal
          transaction={deletingTx}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingTx(null)}
        />
      )}
    </div>
  );
}
