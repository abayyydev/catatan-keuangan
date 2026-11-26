/**
 * Memformat angka menjadi format mata uang Rupiah, contoh: Rp 1.500.000
 */
export function formatRupiah(amount: number): string {
  const isNegative = amount < 0;
  const formatted = Math.round(Math.abs(amount)).toLocaleString("id-ID");
  return `${isNegative ? "-" : ""}Rp ${formatted}`;
}

/**
 * Mengambil tanggal hari ini dalam format YYYY-MM-DD (zona waktu lokal)
 */
export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Mengambil key bulan (YYYY-MM) dari string tanggal YYYY-MM-DD
 */
export function getMonthKey(dateStr: string): string {
  return dateStr.slice(0, 7);
}

/**
 * Memformat tanggal YYYY-MM-DD menjadi format Indonesia, contoh: 26 Nov 2026
 */
export function formatDateIndo(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return dateStr;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Memformat key bulan YYYY-MM menjadi nama bulan Indonesia, contoh: November 2026
 */
export function formatMonthIndo(monthKey: string): string {
  const parts = monthKey.split("-");
  if (parts.length !== 2) return monthKey;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const date = new Date(year, month, 1);
  if (Number.isNaN(date.getTime())) return monthKey;

  return date.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
}
