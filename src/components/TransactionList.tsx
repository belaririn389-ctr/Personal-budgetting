import type { Transaction } from '../types';
import { ArrowDownRight, ArrowUpRight, Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  loading?: boolean;
  onDelete?: (id: string) => void;
}

export function TransactionList({ transactions, loading = false, onDelete }: TransactionListProps) {
  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(dateString));
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <div className="h-6 bg-gray-200 rounded w-1/4 animate-pulse"></div>
        </div>
        <div className="divide-y divide-gray-50">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-6 flex justify-between items-center animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
              <div className="h-5 bg-gray-200 rounded w-24"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800">Transaksi Terbaru</h3>
      </div>
      
      {transactions.length === 0 ? (
        <div className="p-12 text-center text-gray-500">
          <p>Belum ada transaksi.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50">
          {transactions.map(transaction => (
            <div key={transaction.id} className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                  {transaction.type === 'income' ? <ArrowUpRight size={24} /> : <ArrowDownRight size={24} />}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{transaction.description || (transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran')}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{formatDate(transaction.date)}</span>
                    {transaction.categories?.name && (
                      <>
                        <span>•</span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded-full text-xs">{transaction.categories.name}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatRupiah(transaction.amount)}
                </span>
                
                {onDelete && (
                  <button 
                    onClick={() => onDelete(transaction.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Hapus Transaksi"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
