import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';

describe('CategoryEntity', () => {
  describe('Constructor Tests', () => {
    it('should create CategoryEntity with INCOME transaction type - Taxa de Condomínio', () => {
      // Arrange
      const categoryData = {
        name: 'Taxa de Condomínio',
        transactionType: TransactionType.INCOME,
        description:
          'Receita mensal dos moradores referente à taxa de condomínio',
      };

      // Act
      const category = CategoryEntity.create(categoryData);

      // Assert
      expect(category).toBeInstanceOf(CategoryEntity);
      expect(category.name).toBe('Taxa de Condomínio');
      expect(category.transactionType).toBe(TransactionType.INCOME);
      expect(category.description).toBe(
        'Receita mensal dos moradores referente à taxa de condomínio',
      );
      expect(category.id).toBeDefined();
      expect(category.id).toHaveLength(36); // UUID length
      expect(category.createdAt).toBeInstanceOf(Date);
      expect(category.updatedAt).toBeInstanceOf(Date);
    });

    it('should create CategoryEntity with INCOME transaction type - Multa', () => {
      // Arrange
      const categoryData = {
        name: 'Multa',
        transactionType: TransactionType.INCOME,
        description: 'Receita proveniente de multas aplicadas aos moradores',
      };

      // Act
      const category = CategoryEntity.create(categoryData);

      // Assert
      expect(category).toBeInstanceOf(CategoryEntity);
      expect(category.name).toBe('Multa');
      expect(category.transactionType).toBe(TransactionType.INCOME);
      expect(category.description).toBe(
        'Receita proveniente de multas aplicadas aos moradores',
      );
      expect(category.id).toBeDefined();
      expect(category.id).toHaveLength(36); // UUID length
      expect(category.createdAt).toBeInstanceOf(Date);
      expect(category.updatedAt).toBeInstanceOf(Date);
    });

    it('should create CategoryEntity with EXPENSE transaction type - Pagamento de Funcionário', () => {
      // Arrange
      const categoryData = {
        name: 'Pagamento de Funcionário',
        transactionType: TransactionType.EXPENSE,
        description:
          'Despesa com salários e encargos dos funcionários do condomínio',
      };

      // Act
      const category = CategoryEntity.create(categoryData);

      // Assert
      expect(category).toBeInstanceOf(CategoryEntity);
      expect(category.name).toBe('Pagamento de Funcionário');
      expect(category.transactionType).toBe(TransactionType.EXPENSE);
      expect(category.description).toBe(
        'Despesa com salários e encargos dos funcionários do condomínio',
      );
      expect(category.id).toBeDefined();
      expect(category.id).toHaveLength(36); // UUID length
      expect(category.createdAt).toBeInstanceOf(Date);
      expect(category.updatedAt).toBeInstanceOf(Date);
    });

    it('should create CategoryEntity with EXPENSE transaction type - Contas de Energia', () => {
      // Arrange
      const categoryData = {
        name: 'Contas de Energia',
        transactionType: TransactionType.EXPENSE,
        description:
          'Despesa com energia elétrica das áreas comuns do condomínio',
      };

      // Act
      const category = CategoryEntity.create(categoryData);

      // Assert
      expect(category).toBeInstanceOf(CategoryEntity);
      expect(category.name).toBe('Contas de Energia');
      expect(category.transactionType).toBe(TransactionType.EXPENSE);
      expect(category.description).toBe(
        'Despesa com energia elétrica das áreas comuns do condomínio',
      );
      expect(category.id).toBeDefined();
      expect(category.id).toHaveLength(36); // UUID length
      expect(category.createdAt).toBeInstanceOf(Date);
      expect(category.updatedAt).toBeInstanceOf(Date);
    });

    it('should create CategoryEntity with EXPENSE transaction type - Manutenção Predial', () => {
      // Arrange
      const categoryData = {
        name: 'Manutenção Predial',
        transactionType: TransactionType.EXPENSE,
        description:
          'Despesa com reparos e manutenção da estrutura do edifício',
      };

      // Act
      const category = CategoryEntity.create(categoryData);

      // Assert
      expect(category).toBeInstanceOf(CategoryEntity);
      expect(category.name).toBe('Manutenção Predial');
      expect(category.transactionType).toBe(TransactionType.EXPENSE);
      expect(category.description).toBe(
        'Despesa com reparos e manutenção da estrutura do edifício',
      );
      expect(category.id).toBeDefined();
      expect(category.id).toHaveLength(36); // UUID length
      expect(category.createdAt).toBeInstanceOf(Date);
      expect(category.updatedAt).toBeInstanceOf(Date);
    });

    it('should create CategoryEntity with custom ID when provided', () => {
      // Arrange
      const categoryData = {
        name: 'Taxa de Condomínio',
        transactionType: TransactionType.INCOME,
        description:
          'Receita mensal dos moradores referente à taxa de condomínio',
      };
      const customId = 'custom-uuid-123';

      // Act
      const category = CategoryEntity.create(categoryData, customId);

      // Assert
      expect(category.id).toBe(customId);
      expect(category.name).toBe('Taxa de Condomínio');
      expect(category.transactionType).toBe(TransactionType.INCOME);
    });

    it('should generate different IDs for different category instances', () => {
      // Arrange
      const categoryData1 = {
        name: 'Taxa de Condomínio',
        transactionType: TransactionType.INCOME,
        description: 'Receita mensal dos moradores',
      };
      const categoryData2 = {
        name: 'Multa',
        transactionType: TransactionType.INCOME,
        description: 'Receita de multas',
      };

      // Act
      const category1 = CategoryEntity.create(categoryData1);
      const category2 = CategoryEntity.create(categoryData2);

      // Assert
      expect(category1.id).not.toBe(category2.id);
      expect(category1.id).toBeDefined();
      expect(category2.id).toBeDefined();
    });

    it('should create CategoryEntity using fromData method', () => {
      // Arrange
      const existingCategoryData = {
        id: 'existing-uuid-456',
        name: 'Taxa de Condomínio',
        transactionType: TransactionType.INCOME,
        description: 'Receita mensal dos moradores',
        createdAt: new Date('2024-01-01T10:00:00.000Z'),
        updatedAt: new Date('2024-01-02T11:00:00.000Z'),
      };

      // Act
      const category = CategoryEntity.fromData(existingCategoryData);

      // Assert
      expect(category.id).toBe('existing-uuid-456');
      expect(category.name).toBe('Taxa de Condomínio');
      expect(category.transactionType).toBe(TransactionType.INCOME);
      expect(category.description).toBe('Receita mensal dos moradores');
      expect(category.createdAt).toEqual(new Date('2024-01-01T10:00:00.000Z'));
      expect(category.updatedAt).toEqual(new Date('2024-01-02T11:00:00.000Z'));
    });

    it('should return correct object representation using toObject method', () => {
      // Arrange
      const categoryData = {
        name: 'Taxa de Condomínio',
        transactionType: TransactionType.INCOME,
        description: 'Receita mensal dos moradores',
      };

      // Act
      const category = CategoryEntity.create(categoryData);
      const categoryObject = category.toObject();

      // Assert
      expect(categoryObject).toEqual({
        id: category.id,
        name: 'Taxa de Condomínio',
        transactionType: TransactionType.INCOME,
        description: 'Receita mensal dos moradores',
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      });
      expect(categoryObject).toHaveProperty('id');
      expect(categoryObject).toHaveProperty('name');
      expect(categoryObject).toHaveProperty('transactionType');
      expect(categoryObject).toHaveProperty('description');
      expect(categoryObject).toHaveProperty('createdAt');
      expect(categoryObject).toHaveProperty('updatedAt');
    });
  });
});
