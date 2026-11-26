"use client";

import { useState } from "react";
import {
  CATEGORIES,
  type Transaction,
  type TransactionInput,
  type TransactionType,
} from "@/types/cashflow";
import { formatRupiah, getTodayDateString } from "@/lib/format";

interface TransactionFormModalProps {
  initialData: Transaction | null;
  onSave: (data: TransactionInput) => void;
  onClose: () => void;
}

export function TransactionFormModal({
  initialData,
  onSave,
  onClose,
}: TransactionFormModalProps) {
  const isEditing = initialData !== null;

  const [type, setType] = useState<TransactionType>(
    initialData?.type ?? "pengeluaran"
  );
  const [amountRaw, setAmountRaw] = useState<string>(
    initialData ? String(initialData.amount) : ""
  );
  const [category, setCategory] = useState<string>(
    initialData?.category ?? CATEGORIES.pengeluaran[0]
  );
  const [date, setDate] = useState<string>(
    initialData?.date ?? getTodayDateString()
  );
  const [note, setNote] = useState<string>(initialData?.note ?? "");
  const [error, setError] = useState<string>("");

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    const validCategories = CATEGORIES[nextType];
    if (!validCategories.includes(category)) {
      setCategory(validCategories[0]);
    }
    setError("");
  };

  const handleAmountChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "");
    setAmountRaw(digitsOnly);
    if (error) setError("");
  };

  const parsedAmount = Number(amountRaw);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amountRaw || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError("Masukkan nominal lebih dari Rp 0.");
      return;
    }
    if (!category) {
      setError("Pilih kategori transaksi.");
      return;
    }
    if (!date) {
      setError("Pilih tanggal transaksi.");
      return;
    }

    onSave({
      type,
      amount: parsedAmount,
      category,
      date,
      note: note.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-form-title"
    >
      <div className="w-full max-w-lg rounded-t-3xl bg-white p-5 pb-7 shadow-xl sm:rounded-3xl sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2
            id="modal-form-title"
            className="text-lg font-bold text-slate-900"
          >
            {isEditing ? "Edit Transaksi" : "Tambah Transaksi"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pilihan Tipe */}
          <div>
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              Tipe Transaksi
            </span>
            <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-slate-100 p-1.5">
              <button
                type="button"
                onClick={() => handleTypeChange("pemasukan")}
                className={`min-h-[46px] rounded-lg text-sm font-semibold transition-all ${
                  type === "pemasukan"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Pemasukan
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("pengeluaran")}
                className={`min-h-[46px] rounded-lg text-sm font-semibold transition-all ${
                  type === "pengeluaran"
                    ? "bg-rose-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Pengeluaran
              </button>
            </div>
          </div>

          {/* Nominal */}
          <div>
            <label
              htmlFor="tx-amount"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Nominal (Rp)
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                Rp
              </span>
              <input
                id="tx-amount"
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={amountRaw}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-11 pr-4 text-base font-semibold text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
            {parsedAmount > 0 && (
              <p className="mt-1 text-xs font-medium text-slate-500">
                Terbaca: {formatRupiah(parsedAmount)}
              </p>
            )}
          </div>

          {/* Kategori & Tanggal */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tx-category"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Kategori
              </label>
              <select
                id="tx-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              >
                {CATEGORIES[type].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Tanggal
              </label>
              <input
                id="tx-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
          </div>

          {/* Catatan */}
          <div>
            <label
              htmlFor="tx-note"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Catatan{" "}
              <span className="font-normal text-slate-400">(opsional)</span>
            </label>
            <input
              id="tx-note"
              type="text"
              maxLength={120}
              placeholder="Contoh: Makan siang, gaji bulanan..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
            >
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.99]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-[48px] flex-1 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99]"
            >
              {isEditing ? "Simpan Perubahan" : "Simpan Transaksi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
