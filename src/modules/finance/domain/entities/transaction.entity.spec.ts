import { Attachment } from '@/core/value_objects/attachments';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import { DefaultCategories } from '../../../../../test/constants/finance/category.constants';

describe('TransactionEntity', () => {
  describe('Constructor Tests', () => {
    it('should create TransactionEntity for INCOME - Taxa de Condomínio', () => {
      // Arrange
      const taxaCondominioCategory = DefaultCategories.TAXA_CONDOMINIO;
      const transactionData = {
        payerId: 101,
        description: 'Recebimento da taxa de condomínio - Apartamento 101',
        attachments: [
          new Attachment(
            'comprovante-pagamento.pdf',
            'https://storage.example.com/comprovante.pdf',
          ),
        ],
      } as any;

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        taxaCondominioCategory.id,
        taxaCondominioCategory.transactionType,
      );

      // Assert
      expect(transaction).toBeInstanceOf(TransactionEntity);
      expect(transaction.description).toBe(
        'Recebimento da taxa de condomínio - Apartamento 101',
      );
      expect(transaction.type).toBe(TransactionType.INCOME);
      expect(transaction.categoryId).toBe(taxaCondominioCategory.id);
      expect(transaction.attachments).toHaveLength(1);
      expect(transaction.attachments[0].fileName).toBe(
        'comprovante-pagamento.pdf',
      );
      expect(transaction.id).toBeDefined();
      expect(transaction.id).toHaveLength(36); // UUID length
      expect(transaction.createdAt).toBeInstanceOf(Date);
      expect(transaction.updatedAt).toBeInstanceOf(Date);
    });

    it('should create TransactionEntity for INCOME - Multa', () => {
      // Arrange
      const multaCategory = DefaultCategories.MULTA;
      const transactionData = {
        description: 'Multa por utilização inadequada do salão de festas',
        payerId: 302,
        attachments: [
          new Attachment(
            'notificacao-multa.pdf',
            'https://storage.example.com/multa.pdf',
          ),
        ],
      };

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        multaCategory.id,
        multaCategory.transactionType,
      );

      // Assert
      expect(transaction).toBeInstanceOf(TransactionEntity);
      expect(transaction.description).toBe(
        'Multa por utilização inadequada do salão de festas',
      );
      expect(transaction.type).toBe(TransactionType.INCOME);
      expect(transaction.categoryId).toBe(multaCategory.id);
      expect(transaction.attachments).toHaveLength(1);
      expect(transaction.id).toBeDefined();
      expect(transaction.createdAt).toBeInstanceOf(Date);
      expect(transaction.updatedAt).toBeInstanceOf(Date);
    });

    it('should create TransactionEntity for EXPENSE - Pagamento de Funcionário', () => {
      // Arrange
      const funcionarioCategory = DefaultCategories.PAGAMENTO_FUNCIONARIO;
      const transactionData = {
        payerId: null,
        description: 'Pagamento salário porteiro - Outubro 2025',
        attachments: [
          new Attachment(
            'holerite-outubro.pdf',
            'https://storage.example.com/holerite.pdf',
          ),
          new Attachment(
            'comprovante-deposito.pdf',
            'https://storage.example.com/deposito.pdf',
          ),
        ],
      };

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        funcionarioCategory.id,
        funcionarioCategory.transactionType,
      );

      // Assert
      expect(transaction).toBeInstanceOf(TransactionEntity);
      expect(transaction.description).toBe(
        'Pagamento salário porteiro - Outubro 2025',
      );
      expect(transaction.type).toBe(TransactionType.EXPENSE);
      expect(transaction.categoryId).toBe(funcionarioCategory.id);
      expect(transaction.attachments).toHaveLength(2);
      expect(transaction.attachments[0].fileName).toBe('holerite-outubro.pdf');
      expect(transaction.attachments[1].fileName).toBe(
        'comprovante-deposito.pdf',
      );
      expect(transaction.id).toBeDefined();
      expect(transaction.createdAt).toBeInstanceOf(Date);
      expect(transaction.updatedAt).toBeInstanceOf(Date);
    });

    it('should create TransactionEntity for EXPENSE - Contas de Energia', () => {
      // Arrange
      const energiaCategory = DefaultCategories.CONTAS_ENERGIA;
      const transactionData = {
        description: 'Conta de energia elétrica - Setembro 2025 - Áreas comuns',
        payerId: null,
        attachments: [
          new Attachment(
            'conta-energia-setembro.pdf',
            'https://storage.example.com/energia.pdf',
          ),
        ],
      };

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        energiaCategory.id,
        energiaCategory.transactionType,
      );

      // Assert
      expect(transaction).toBeInstanceOf(TransactionEntity);
      expect(transaction.description).toBe(
        'Conta de energia elétrica - Setembro 2025 - Áreas comuns',
      );
      expect(transaction.type).toBe(TransactionType.EXPENSE);
      expect(transaction.categoryId).toBe(energiaCategory.id);
      expect(transaction.attachments).toHaveLength(1);
      expect(transaction.id).toBeDefined();
      expect(transaction.createdAt).toBeInstanceOf(Date);
      expect(transaction.updatedAt).toBeInstanceOf(Date);
    });

    it('should create TransactionEntity for EXPENSE - Manutenção Predial', () => {
      // Arrange
      const manutencaoCategory = DefaultCategories.MANUTENCAO_PREDIAL;
      const transactionData = {
        description: 'Reparo no elevador - Substituição de cabo de aço',
        payerId: null,
        attachments: [
          new Attachment(
            'orcamento-elevador.pdf',
            'https://storage.example.com/orcamento.pdf',
          ),
          new Attachment(
            'nota-fiscal-servico.pdf',
            'https://storage.example.com/nf.pdf',
          ),
        ],
      };

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        manutencaoCategory.id,
        manutencaoCategory.transactionType,
      );

      // Assert
      expect(transaction).toBeInstanceOf(TransactionEntity);
      expect(transaction.description).toBe(
        'Reparo no elevador - Substituição de cabo de aço',
      );
      expect(transaction.type).toBe(TransactionType.EXPENSE);
      expect(transaction.categoryId).toBe(manutencaoCategory.id);
      expect(transaction.attachments).toHaveLength(2);
      expect(transaction.id).toBeDefined();
      expect(transaction.createdAt).toBeInstanceOf(Date);
      expect(transaction.updatedAt).toBeInstanceOf(Date);
    });

    it('should create TransactionEntity without attachments', () => {
      // Arrange
      const taxaCondominioCategory = DefaultCategories.TAXA_CONDOMINIO;
      const transactionData = {
        payerId: 109,
        description: 'Recebimento da taxa de condomínio - Apartamento 202',
        attachments: [],
      };

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        taxaCondominioCategory.id,
        taxaCondominioCategory.transactionType,
      );

      // Assert
      expect(transaction).toBeInstanceOf(TransactionEntity);
      expect(transaction.description).toBe(
        'Recebimento da taxa de condomínio - Apartamento 202',
      );
      expect(transaction.type).toBe(TransactionType.INCOME);
      expect(transaction.categoryId).toBe(taxaCondominioCategory.id);
      expect(transaction.attachments).toHaveLength(0);
      expect(transaction.id).toBeDefined();
    });

    it('should create TransactionEntity with custom ID when provided', () => {
      // Arrange
      const energiaCategory = DefaultCategories.CONTAS_ENERGIA;
      const transactionData = {
        payerId: null,
        description: 'Conta de energia - Outubro 2025',
        attachments: [],
      };
      const customId = 'custom-transaction-123';

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        energiaCategory.id,
        energiaCategory.transactionType,
        customId,
      );

      // Assert
      expect(transaction.id).toBe(customId);
      expect(transaction.description).toBe('Conta de energia - Outubro 2025');
      expect(transaction.type).toBe(TransactionType.EXPENSE);
      expect(transaction.categoryId).toBe(energiaCategory.id);
    });

    it('should generate different IDs for different transaction instances', () => {
      // Arrange
      const taxaCondominioCategory = DefaultCategories.TAXA_CONDOMINIO;
      const transactionData1 = {
        payerId: 110,
        description: 'Taxa condomínio - Apt 101',
        attachments: [],
      };
      const transactionData2 = {
        payerId: 111,
        description: 'Taxa condomínio - Apt 102',
        attachments: [],
      };

      // Act
      const transaction1 = TransactionEntity.create(
        transactionData1,
        taxaCondominioCategory.id,
        taxaCondominioCategory.transactionType,
      );
      const transaction2 = TransactionEntity.create(
        transactionData2,
        taxaCondominioCategory.id,
        taxaCondominioCategory.transactionType,
      );

      // Assert
      expect(transaction1.id).not.toBe(transaction2.id);
      expect(transaction1.id).toBeDefined();
      expect(transaction2.id).toBeDefined();
    });

    it('should create TransactionEntity using fromData method', () => {
      // Arrange
      const existingTransactionData = {
        id: 'existing-transaction-456',
        payerId: 110,
        description: 'Transação já existente no sistema',
        type: TransactionType.INCOME,
        categoryId: DefaultCategories.TAXA_CONDOMINIO.id,
        attachments: [
          new Attachment(
            'documento.pdf',
            'https://storage.example.com/doc.pdf',
          ),
        ],
        createdAt: new Date('2024-01-01T10:00:00.000Z'),
        updatedAt: new Date('2024-01-02T11:00:00.000Z'),
      };

      // Act
      const transaction = TransactionEntity.fromData(existingTransactionData);

      // Assert
      expect(transaction.id).toBe('existing-transaction-456');
      expect(transaction.description).toBe('Transação já existente no sistema');
      expect(transaction.type).toBe(TransactionType.INCOME);
      expect(transaction.categoryId).toBe(DefaultCategories.TAXA_CONDOMINIO.id);
      expect(transaction.attachments).toHaveLength(1);
      expect(transaction.createdAt).toEqual(
        new Date('2024-01-01T10:00:00.000Z'),
      );
      expect(transaction.updatedAt).toEqual(
        new Date('2024-01-02T11:00:00.000Z'),
      );
    });

    it('should return correct object representation using toObject method', () => {
      // Arrange
      const multaCategory = DefaultCategories.MULTA;
      const transactionData = {
        payerId: 101,
        description: 'Multa por atraso na taxa',
        attachments: [],
      };

      // Act
      const transaction = TransactionEntity.create(
        transactionData,
        multaCategory.id,
        multaCategory.transactionType,
      );
      const transactionObject = transaction.toObject();

      // Assert
      expect(transactionObject).toEqual({
        id: transaction.id,
        payerId: 101,
        description: 'Multa por atraso na taxa',
        categoryId: multaCategory.id,
        attachments: [],
        type: TransactionType.INCOME,
        createdAt: transaction.createdAt,
        updatedAt: transaction.updatedAt,
      });
      expect(transactionObject).toHaveProperty('id');
      expect(transactionObject).toHaveProperty('description');
      expect(transactionObject).toHaveProperty('type');
      expect(transactionObject).toHaveProperty('createdAt');
      expect(transactionObject).toHaveProperty('updatedAt');
    });

    it('should maintain transaction type consistency with category', () => {
      // Arrange
      const incomeCategory = DefaultCategories.TAXA_CONDOMINIO;
      const expenseCategory = DefaultCategories.PAGAMENTO_FUNCIONARIO;

      // Act
      const incomeTransaction = TransactionEntity.create(
        { description: 'Receita', payerId: 101, attachments: [] },
        incomeCategory.id,
        incomeCategory.transactionType,
      );
      const expenseTransaction = TransactionEntity.create(
        { description: 'Despesa', payerId: null, attachments: [] },
        expenseCategory.id,
        expenseCategory.transactionType,
      );

      // Assert
      expect(incomeTransaction.type).toBe(TransactionType.INCOME);
      expect(incomeTransaction.type).toBe(incomeCategory.transactionType);
      expect(expenseTransaction.type).toBe(TransactionType.EXPENSE);
      expect(expenseTransaction.type).toBe(expenseCategory.transactionType);
    });
  });
});
