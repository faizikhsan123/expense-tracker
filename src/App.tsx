import { useEffect, useState } from "react";
import "./App.css";
import { TransactionForm } from "./components/form";
import { SummaryCards } from "./components/summaryCard";
import type { transaksi } from "./types/transaksi";
import { EmptyState } from "./components/empty";
import { TransactionList } from "./components/transacationList";

const App = () => {
  const [transactions, setTransactions] = useState<transaksi[]>(() => {
    const saved = localStorage.getItem("transactions"); // ambil data dari localStorage
    if (saved) {
      return JSON.parse(saved); // ada data → parse ke array
    }
    return []; // kosong → array kosong
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions)); // simpan ke localStorage dan parse ke string
  }, [transactions]);

  const AddTransaksi = (data: transaksi) => {
    setTransactions([
      ...transactions,
      {
        //menggabungkan data sebelumnya dengan data baru
        ...data,
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
      },
    ]);
  };

  const deleteTransaksi = (id: number | string) => {
    setTransactions(transactions.filter((tx) => tx.id !== id)); //tx ini tiap transaksi id item tidak smaa dengan id yang diklik (hapus)
  };

  return (
    <div>
      <div className="min-h-screen bg-zinc-900 text-white p-6">
        <div className="max-w-lg mx-auto">
          {/* header */}
          <div className="flex items-center justify-between mb-6 pb-5 border-b border-zinc-800">
            <div>
              <h1 className="text-xl font-bold text-white">
                💰 Expense Tracker
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                Catat pengeluaran harianmu
              </p>
            </div>
            <span className="text-xs text-zinc-600">React + TypeScript</span>
          </div>

          {/* summary */}
          {/* ditambahkan properti transaksi agar bisa ngambil data */}
          <SummaryCards transaksi={transactions} />

          {/* form */}
          <TransactionForm AddTransaksi={AddTransaksi} />
          {transactions.length === 0 ? (
            <EmptyState />
          ) : (
            <TransactionList
              transactions={transactions}
              deleteTransaksi={deleteTransaksi}
            />
          )}

          {/* sementara tampil semua biar bisa lihat tampilannya */}
          {/* <TransactionList /> */}
        </div>
      </div>
      {/* <SummaryCards></SummaryCards>
        <TransactionForm></TransactionForm> */}
    </div>
  );
};

export default App;
