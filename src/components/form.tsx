import { useForm } from "react-hook-form";
import type { transaksi } from "../types/transaksi";

export function TransactionForm({ AddTransaksi }: { AddTransaksi: (data: transaksi) => void }) {
  const { register, handleSubmit, reset } = useForm<transaksi>();

  const onSubmit = (data: transaksi) => {
    AddTransaksi(data);
    reset();
  };

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 mb-6">
      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-4">
        Tambah Transaksi
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-3">
          {/* deskripsi */}
          <input
            {...register("description")}
            type="text"
            placeholder="Deskripsi transaksi..."
            className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-sm outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-500"
          />

          {/* jumlah */}
          <input
            {...register("amount", { valueAsNumber: true })}
            type="number"
            placeholder="Jumlah (Rp)"
            className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-sm outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-500"
          />

          <div className="grid grid-cols-2 gap-3">
            {/* kategori */}
            <select
              {...register("category")}
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-sm outline-none focus:border-zinc-500 transition-colors"
            >
              <option value="">Pilih Kategori</option>
              <option value="Makanan">🍜 Makanan</option>
              <option value="Transport">🚌 Transport</option>
              <option value="Hiburan">🎮 Hiburan</option>
              <option value="Kesehatan">💊 Kesehatan</option>
              <option value="Belanja">🛍️ Belanja</option>
              <option value="Lainnya">📦 Lainnya</option>
            </select>

            {/* tipe */}
            <select
              {...register("type")}
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-sm outline-none focus:border-zinc-500 transition-colors"
            >
              <option value="expense">Pengeluaran</option>
              <option value="income">Pemasukan</option>
            </select>
          </div>

          {/* tombol submit */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors"
          >
            + Tambah Transaksi
          </button>
        </div>
      </form>
    </div>
  );
}