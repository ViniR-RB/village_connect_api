import CategoryModel from '@/modules/finance/infra/models/category.model';
import TransactionModel from '@/modules/finance/infra/models/transaction.model';

export interface TransactionQueryOptions {
  selectFields?: (keyof TransactionModel)[];
  relations?: string[];
  transactionId?: string;
}
export interface CategoryQueryOptions {
  selectFields?: (keyof CategoryModel)[];
  relations?: string[];
  categoryId?: string;
}
