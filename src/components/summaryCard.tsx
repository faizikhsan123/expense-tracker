import type { transaksi } from "../types/transaksi"

export function SummaryCards({ transaksi }: { transaksi: transaksi[] }) {
  //transaksi pertama itu nama variabel
  //transaksi kedua itu properti agar bisa ngirim data ke App.tsx
  //acc itu accumulator artinya nilai awal yaitu si 0

  const income = transaksi.filter((tx) => tx.type === "income").reduce((acc, tx) => acc + tx.amount, 0)
  const expense = transaksi.filter((tx) => tx.type === "expense").reduce((acc, tx) => acc + tx.amount, 0)
  const balance = income - expense

  

  const fmt = (n: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      {/* saldo */}
      <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center">
        <p className="text-xs text-zinc-400 mb-1">Total Saldo</p>
        <p className="text-lg font-bold text-white">{fmt(balance)}</p>
      </div>

      {/* pemasukan */}
      <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center">
        <p className="text-xs text-zinc-400 mb-1">Pemasukan</p>
        <p className="text-lg font-bold text-emerald-400">+{fmt(income)}</p>
      </div>

      {/* pengeluaran */}
      <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center">
        <p className="text-xs text-zinc-400 mb-1">Pengeluaran</p>
        <p className="text-lg font-bold text-rose-400">-{fmt(expense)}</p>
      </div>
    </div>
  )
}