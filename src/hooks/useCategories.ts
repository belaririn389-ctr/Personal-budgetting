import { useState, useEffect } from 'react';
import { supabase } from '../config/supabaseClient';
import type { Category } from '../types';
import { useAuth } from '../context/AuthContext';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCategories();
    }
  }, [user]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setCategories(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async (name: string, type: 'income' | 'expense', icon?: string) => {
    if (!user) return { data: null, error: 'User not logged in' };

    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([{ user_id: user.id, name, type, icon }])
        .select()
        .single();

      if (error) throw error;
      
      setCategories(prev => [data, ...prev]);
      return { data, error: null };
    } catch (err: any) {
      return { data: null, error: err.message };
    }
  };

  return { categories, loading, error, addCategory, refreshCategories: fetchCategories };
}
