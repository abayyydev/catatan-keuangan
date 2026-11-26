import type { Transaction } from "@/types/cashflow";

export const STORAGE_KEY = "cashflow-transactions";

function isValidTransaction(item: unknown): item is Transaction {
  if (typeof item !== "object" || item === null) return false;
  const record = item as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    (record.type === "pemasukan" || record.type === "pengeluaran") &&
    typeof record.amount === "number" &&
    Number.isFinite(record.amount) &&
    record.amount > 0 &&
    typeof record.category === "string" &&
    typeof record.date === "string" &&
    typeof record.note === "string" &&
    typeof record.createdAt === "number"
  );
}

export function loadTransactions(): Transaction[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidTransaction);
  } catch {
    return [];
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    // Abaikan jika penyimpanan penuh atau tidak tersedia
  }
}
