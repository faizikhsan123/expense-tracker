import type { transaksi } from "../types/transaksi";

function categoryIcon(category: string) {
  const icons: Record<string, string> = {
    Makanan: "🍜",
    Transport: "🚌",
    Hiburan: "🎮",
    Kesehatan: "💊",
    Belanja: "🛍️",
    Lainnya: "📦",
    Pemasukan: "💼",
  };
  return icons[category] ?? "💰";
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(n);

export function TransactionItem({
  tx,
  deleteTransaksi,
}: {
  tx: transaksi;
  deleteTransaksi: (id: string) => void;
}) {
  const dateLabel = new Date(tx.date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700 last:border-0 hover:bg-zinc-700/30 transition-colors group">
      <div className="flex items-center gap-3">
        {/* icon */}
        <div className="w-9 h-9 rounded-lg bg-zinc-700 flex items-center justify-center text-base shrink-0">
          {categoryIcon(tx.category)}
        </div>

        {/* info */}
        <div>
          <p className="text-sm font-medium text-white">{tx.description}</p>
          <p className="text-xs text-zinc-500">
            {tx.category} · {dateLabel}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* amount */}
        <p className={`text-sm font-semibold ${tx.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
          {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
        </p>

        {/* tombol hapus */}
        <button
          onClick={() => deleteTransaksi(tx.id)}
          className="text-zinc-600 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100 text-xs"
        >
          ✕
        </button>
      </div>
    </div>
  );
}