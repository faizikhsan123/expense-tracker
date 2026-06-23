import type { transaksi } from "../types/transaksi";
import { TransactionItem } from "./transactionItem";

export function TransactionList({
  transactions,
  deleteTransaksi,
}: {
  transactions: transaksi[];
  deleteTransaksi: (id: number | string) => void;
}) {
  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl overflow-hidden">
      {/* header + filter */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700">
        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
          Riwayat Transaksi
        </p>

        {/* filter dropdown */}
        <select className="text-xs bg-zinc-700 border border-zinc-600 text-zinc-300 rounded-lg px-3 py-1.5 outline-none">
          <option value="">Semua</option>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
          <option value="Makanan">Makanan</option>
          <option value="Transport">Transport</option>
          <option value="Hiburan">Hiburan</option>
        </select>
      </div>

      {/* list */}
      {/* TODO: ganti ini dengan transactions.map((tx) => <TransactionItem key={tx.id} tx={tx} />) */}
      {transactions.map((tx) => (
        <TransactionItem key={tx.id} tx={tx} deleteTransaksi={deleteTransaksi} />
      ))}
    </div>
  );
}
