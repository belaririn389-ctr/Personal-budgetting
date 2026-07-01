import React, { useState } from 'react';
import { useCategories } from '../hooks/useCategories';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowDownRight, ArrowUpRight, Plus } from 'lucide-react';

export default function Categories() {
  const { categories, loading, addCategory } = useCategories();
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    setError(null);
    
    const { error: submitError } = await addCategory(name.trim(), type);
    
    if (submitError) {
      setError(submitError);
    } else {
      setName('');
    }
    
    setIsSubmitting(false);
  };

  const incomeCategories = categories.filter(c => c.type === 'income');
  const expenseCategories = categories.filter(c => c.type === 'expense');

  return (
    <div className="min-h-screen bg-gray-50/50 pb-12">
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Manajemen Kategori</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Tambah Kategori Baru</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
                <input
                  type="text"
                  required
                  placeholder="Makan, Gaji, dll"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipe</label>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-sm font-medium transition-all ${
                      type === 'expense' ? 'bg-white shadow-sm text-red-600' : 'text-gray-500 hover:text-gray-700'
                    }`}
                    onClick={() => setType('expense')}
                  >
                    <ArrowDownRight size={16} /> Pengeluaran
                  </button>
                  <button
                    type="button"
                    className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-sm font-medium transition-all ${
                      type === 'income' ? 'bg-white shadow-sm text-green-600' : 'text-gray-500 hover:text-gray-700'
                    }`}
                    onClick={() => setType('income')}
                  >
                    <ArrowUpRight size={16} /> Pemasukan
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSubmitting || !name.trim()}
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus size={18} />
                <span>{isSubmitting ? 'Menyimpan...' : 'Tambah Kategori'}</span>
              </button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
              <div className="bg-red-100 text-red-600 p-1.5 rounded-lg"><ArrowDownRight size={18} /></div>
              Kategori Pengeluaran
            </h3>
            
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => <div key={i} className="h-12 bg-gray-200 animate-pulse rounded-lg"></div>)}
              </div>
            ) : expenseCategories.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">Belum ada kategori pengeluaran.</p>
            ) : (
              <ul className="space-y-3">
                {expenseCategories.map(cat => (
                  <li key={cat.id} className="bg-white px-4 py-3 rounded-lg border border-gray-100 shadow-sm flex items-center justify-between">
                    <span className="font-medium text-gray-700">{cat.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
              <div className="bg-green-100 text-green-600 p-1.5 rounded-lg"><ArrowUpRight size={18} /></div>
              Kategori Pemasukan
            </h3>
            
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => <div key={i} className="h-12 bg-gray-200 animate-pulse rounded-lg"></div>)}
              </div>
            ) : incomeCategories.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">Belum ada kategori pemasukan.</p>
            ) : (
              <ul className="space-y-3">
                {incomeCategories.map(cat => (
                  <li key={cat.id} className="bg-white px-4 py-3 rounded-lg border border-gray-100 shadow-sm flex items-center justify-between">
                    <span className="font-medium text-gray-700">{cat.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
