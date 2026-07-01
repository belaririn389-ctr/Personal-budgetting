import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { SummaryCards } from '../components/SummaryCards';
import { TransactionList } from '../components/TransactionList';
import { TransactionFormModal } from '../components/TransactionFormModal';
import { Plus, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { transactions, loading, summary, deleteTransaction, refreshTransactions } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const handleAddTransactionClick = () => {
    setIsModalOpen(true);
  };

  const handleTransactionSuccess = () => {
    setIsModalOpen(false);
    refreshTransactions();
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Personal Budget
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/categories"
                className="text-gray-500 hover:bg-gray-100 p-2 rounded-lg transition-colors"
                title="Kelola Kategori"
              >
                <Settings size={20} />
              </Link>
              <span className="text-gray-600 text-sm hidden sm:inline-block font-medium border-l border-gray-200 pl-4">
                {user?.email}
              </span>
              <button
                onClick={handleLogout}
                className="bg-white px-4 py-2 border border-gray-200 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-gray-500 text-sm mt-1">Ringkasan keuangan Anda</p>
          </div>
          <button 
            onClick={handleAddTransactionClick}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95"
          >
            <Plus size={18} />
            <span className="font-medium">Tambah</span>
          </button>
        </div>

        <SummaryCards 
          totalIncome={summary.totalIncome} 
          totalExpense={summary.totalExpense} 
          balance={summary.balance} 
          loading={loading}
        />

        <TransactionList 
          transactions={transactions} 
          loading={loading} 
          onDelete={deleteTransaction}
        />

        <TransactionFormModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleTransactionSuccess}
        />
      </main>
    </div>
  );
}
