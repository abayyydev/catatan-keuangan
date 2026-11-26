"use client";

import type { Transaction } from "@/types/cashflow";
import { formatDateIndo, formatRupiah } from "@/lib/format";

interface DeleteConfirmModalProps {
  transaction: Transaction;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmModal({
  transaction,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="w-full max-w-md rounded-t-3xl bg-white p-5 pb-7 shadow-xl sm:rounded-3xl sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h2
              id="delete-modal-title"
              className="text-base font-bold text-slate-900"
            >
              Hapus Transaksi?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Transaksi ini akan dihapus permanen dari catatan Anda.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-800">
              {transaction.category}
            </span>
            <span
              className={`font-bold ${
                transaction.type === "pemasukan"
                  ? "text-emerald-600"
                  : "text-rose-600"
              }`}
            >
              {transaction.type === "pemasukan" ? "+" : "-"}
              {formatRupiah(transaction.amount)}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {formatDateIndo(transaction.date)}
            {transaction.note ? ` • ${transaction.note}` : ""}
          </p>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] flex-1 rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
