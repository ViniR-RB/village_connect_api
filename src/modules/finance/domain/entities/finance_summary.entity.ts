import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';

export interface FinanceSummaryProps {
  totalIncome: number;
  totalExpense: number;
  incomeCount: number;
  expenseCount: number;
  balance: number;
  transactions: TransactionEntity[];
  periodStart: Date;
  periodEnd: Date;
}

export default class FinanceSummaryEntity {
  private constructor(private readonly props: FinanceSummaryProps) {}

  static calculateFromTransactions(
    transactions: TransactionEntity[],
    periodStart: Date,
    periodEnd: Date,
  ): FinanceSummaryEntity {
    let totalIncome = 0;
    let totalExpense = 0;
    let incomeCount = 0;
    let expenseCount = 0;

    transactions.forEach(transaction => {
      if (transaction.type === TransactionType.INCOME) {
        totalIncome += transaction.amount;
        incomeCount++;
      } else if (transaction.type === TransactionType.EXPENSE) {
        totalExpense += transaction.amount;
        expenseCount++;
      }
    });

    const balance = totalIncome - totalExpense;

    return new FinanceSummaryEntity({
      totalIncome,
      totalExpense,
      incomeCount,
      expenseCount,
      balance,
      transactions,
      periodStart,
      periodEnd,
    });
  }

  get totalIncome(): number {
    return this.props.totalIncome;
  }

  get totalExpense(): number {
    return this.props.totalExpense;
  }

  get incomeCount(): number {
    return this.props.incomeCount;
  }

  get expenseCount(): number {
    return this.props.expenseCount;
  }

  get balance(): number {
    return this.props.balance;
  }

  get transactions(): TransactionEntity[] {
    return this.props.transactions;
  }

  get periodStart(): Date {
    return this.props.periodStart;
  }

  get periodEnd(): Date {
    return this.props.periodEnd;
  }

  get totalTransactions(): number {
    return this.incomeCount + this.expenseCount;
  }

  toObject() {
    return {
      totalIncome: this.totalIncome,
      totalExpense: this.totalExpense,
      incomeCount: this.incomeCount,
      expenseCount: this.expenseCount,
      balance: this.balance,
      totalTransactions: this.totalTransactions,
      periodStart: this.periodStart,
      periodEnd: this.periodEnd,
    };
  }
}
