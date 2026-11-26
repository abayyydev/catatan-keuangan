export type TransactionType = "pemasukan" | "pengeluaran";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  note: string;
  createdAt: number;
}

export type TransactionInput = Omit<Transaction, "id" | "createdAt">;

export const CATEGORIES: Record<TransactionType, readonly string[]> = {
  pemasukan: [
    "Gaji",
    "Bonus",
    "Usaha",
    "Investasi",
    "Hadiah",
    "Lainnya",
  ],
  pengeluaran: [
    "Makanan & Minuman",
    "Transportasi",
    "Belanja",
    "Tagihan & Utilitas",
    "Kesehatan",
    "Hiburan",
    "Pendidikan",
    "Lainnya",
  ],
} as const;
