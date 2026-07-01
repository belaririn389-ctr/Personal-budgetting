export interface Category {
  id: string;
  user_id: string;
  name: string;
  type: 'income' | 'expense';
  icon?: string | null;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: string | null;
  amount: number;
  date: string;
  description?: string | null;
  type: 'income' | 'expense';
  image_url?: string | null;
  created_at: string;
  categories?: Category | null; // For joined queries
}
