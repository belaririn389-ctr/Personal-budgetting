import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  loading?: boolean;
}

export function SummaryCards({ totalIncome, totalExpense, balance, loading = false }: SummaryCardsProps) {
  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 shadow-lg shadow-blue-500/30 text-white relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-20 transform group-hover:scale-110 transition-transform duration-300">
          <Wallet size={80} strokeWidth={1} />
        </div>
        <div className="relative z-10">
          <h3 className="text-blue-100 font-medium mb-1">Total Saldo</h3>
          <p className="text-3xl font-bold">{formatRupiah(balance)}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-green-100 p-2 rounded-lg text-green-600">
            <ArrowUpRight size={20} />
          </div>
          <h3 className="text-gray-500 font-medium">Pemasukan</h3>
        </div>
        <p className="text-2xl font-bold text-gray-800">{formatRupiah(totalIncome)}</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-red-100 p-2 rounded-lg text-red-600">
            <ArrowDownRight size={20} />
          </div>
          <h3 className="text-gray-500 font-medium">Pengeluaran</h3>
        </div>
        <p className="text-2xl font-bold text-gray-800">{formatRupiah(totalExpense)}</p>
      </div>
    </div>
  );
}
