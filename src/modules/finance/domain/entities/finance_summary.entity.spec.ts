import FinanceSummaryEntity from '@/modules/finance/domain/entities/finance_summary.entity';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';

describe('FinanceSummaryEntity', () => {
  describe('calculateFromTransactions', () => {
    it('should calculate summary correctly with mixed income and expense transactions', () => {
      // Arrange
      const periodStart = new Date('2024-01-01T00:00:00.000Z');
      const periodEnd = new Date('2024-01-31T23:59:59.999Z');

      const incomeTransaction1 = TransactionEntity.fromData({
        id: '1',
        description: 'Taxa de condomínio',
        type: TransactionType.INCOME,
        categoryId: 'cat-1',
        payerId: 101,
        amount: 450.0,
        attachments: [],
        createdAt: new Date('2024-01-15T10:00:00.000Z'),
        updatedAt: new Date('2024-01-15T10:00:00.000Z'),
      });

      const incomeTransaction2 = TransactionEntity.fromData({
        id: '2',
        description: 'Multa',
        type: TransactionType.INCOME,
        categoryId: 'cat-2',
        payerId: 102,
        amount: 150.0,
        attachments: [],
        createdAt: new Date('2024-01-20T10:00:00.000Z'),
        updatedAt: new Date('2024-01-20T10:00:00.000Z'),
      });

      const expenseTransaction1 = TransactionEntity.fromData({
        id: '3',
        description: 'Conta de energia',
        type: TransactionType.EXPENSE,
        categoryId: 'cat-3',
        payerId: null,
        amount: 200.5,
        attachments: [],
        createdAt: new Date('2024-01-10T10:00:00.000Z'),
        updatedAt: new Date('2024-01-10T10:00:00.000Z'),
      });

      const expenseTransaction2 = TransactionEntity.fromData({
        id: '4',
        description: 'Manutenção',
        type: TransactionType.EXPENSE,
        categoryId: 'cat-4',
        payerId: null,
        amount: 100.25,
        attachments: [],
        createdAt: new Date('2024-01-25T10:00:00.000Z'),
        updatedAt: new Date('2024-01-25T10:00:00.000Z'),
      });

      const transactions = [
        incomeTransaction1,
        incomeTransaction2,
        expenseTransaction1,
        expenseTransaction2,
      ];

      // Act
      const summary = FinanceSummaryEntity.calculateFromTransactions(
        transactions,
        periodStart,
        periodEnd,
      );

      // Assert
      expect(summary.totalIncome).toBe(600.0); // 450 + 150
      expect(summary.totalExpense).toBe(300.75); // 200.50 + 100.25
      expect(summary.incomeCount).toBe(2);
      expect(summary.expenseCount).toBe(2);
      expect(summary.balance).toBe(299.25); // 600 - 300.75
      expect(summary.totalTransactions).toBe(4);
      expect(summary.periodStart).toEqual(periodStart);
      expect(summary.periodEnd).toEqual(periodEnd);
      expect(summary.transactions).toHaveLength(4);
    });

    it('should handle empty transactions list', () => {
      // Arrange
      const periodStart = new Date('2024-01-01T00:00:00.000Z');
      const periodEnd = new Date('2024-01-31T23:59:59.999Z');
      const transactions: TransactionEntity[] = [];

      // Act
      const summary = FinanceSummaryEntity.calculateFromTransactions(
        transactions,
        periodStart,
        periodEnd,
      );

      // Assert
      expect(summary.totalIncome).toBe(0);
      expect(summary.totalExpense).toBe(0);
      expect(summary.incomeCount).toBe(0);
      expect(summary.expenseCount).toBe(0);
      expect(summary.balance).toBe(0);
      expect(summary.totalTransactions).toBe(0);
    });

    it('should handle only income transactions', () => {
      // Arrange
      const periodStart = new Date('2024-01-01T00:00:00.000Z');
      const periodEnd = new Date('2024-01-31T23:59:59.999Z');

      const incomeTransaction = TransactionEntity.fromData({
        id: '1',
        description: 'Taxa de condomínio',
        type: TransactionType.INCOME,
        categoryId: 'cat-1',
        payerId: 101,
        amount: 500.0,
        attachments: [],
        createdAt: new Date('2024-01-15T10:00:00.000Z'),
        updatedAt: new Date('2024-01-15T10:00:00.000Z'),
      });

      const transactions = [incomeTransaction];

      // Act
      const summary = FinanceSummaryEntity.calculateFromTransactions(
        transactions,
        periodStart,
        periodEnd,
      );

      // Assert
      expect(summary.totalIncome).toBe(500.0);
      expect(summary.totalExpense).toBe(0);
      expect(summary.incomeCount).toBe(1);
      expect(summary.expenseCount).toBe(0);
      expect(summary.balance).toBe(500.0);
      expect(summary.totalTransactions).toBe(1);
    });

    it('should return correct object representation', () => {
      // Arrange
      const periodStart = new Date('2024-01-01T00:00:00.000Z');
      const periodEnd = new Date('2024-01-31T23:59:59.999Z');

      const transaction = TransactionEntity.fromData({
        id: '1',
        description: 'Taxa de condomínio',
        type: TransactionType.INCOME,
        categoryId: 'cat-1',
        payerId: 101,
        amount: 450.0,
        attachments: [],
        createdAt: new Date('2024-01-15T10:00:00.000Z'),
        updatedAt: new Date('2024-01-15T10:00:00.000Z'),
      });

      const summary = FinanceSummaryEntity.calculateFromTransactions(
        [transaction],
        periodStart,
        periodEnd,
      );

      // Act
      const summaryObject = summary.toObject();

      // Assert
      expect(summaryObject).toEqual({
        totalIncome: 450.0,
        totalExpense: 0,
        incomeCount: 1,
        expenseCount: 0,
        balance: 450.0,
        totalTransactions: 1,
        periodStart,
        periodEnd,
      });
    });
  });
});
