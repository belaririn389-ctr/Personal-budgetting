import { useState, useEffect } from 'react';
import { supabase } from '../config/supabaseClient';
import type { Transaction } from '../types';
import { useAuth } from '../context/AuthContext';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchTransactions();
    }
  }, [user]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('transactions')
        .select('*, categories(*)')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (transactionData: Omit<Transaction, 'id' | 'created_at' | 'user_id' | 'categories'>) => {
    if (!user) return { data: null, error: 'User not logged in' };

    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([{ ...transactionData, user_id: user.id }])
        .select('*, categories(*)')
        .single();

      if (error) throw error;
      
      setTransactions(prev => [data, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      return { data, error: null };
    } catch (err: any) {
      return { data: null, error: err.message };
    }
  };
  
  const deleteTransaction = async (id: string) => {
    try {
      const { error } = await supabase.from('transactions').delete().eq('id', id);
      if (error) throw error;
      setTransactions(prev => prev.filter(t => t.id !== id));
      return { error: null };
    } catch (err: any) {
      return { error: err.message };
    }
  }

  // Calculate summaries
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);
    
  const balance = totalIncome - totalExpense;

  return { 
    transactions, 
    loading, 
    error, 
    addTransaction, 
    deleteTransaction,
    refreshTransactions: fetchTransactions,
    summary: { totalIncome, totalExpense, balance }
  };
}
