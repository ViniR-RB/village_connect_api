import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';

/**
 * Categorias padrão do sistema financeiro do condomínio
 * Estas categorias são pré-definidas e podem ser utilizadas em toda a aplicação
 */
export class DefaultCategories {
  // ================================
  // CATEGORIAS DE RECEITA (INCOME)
  // ================================

  /**
   * Taxa de Condomínio - Principal fonte de receita mensal
   */
  static readonly TAXA_CONDOMINIO = CategoryEntity.create(
    {
      name: 'Taxa de Condomínio',
      transactionType: TransactionType.INCOME,
      description:
        'Receita mensal dos moradores referente à taxa de condomínio',
    },
    'cat-001-taxa-condominio',
  );

  /**
   * Multa - Receitas provenientes de penalidades aplicadas
   */
  static readonly MULTA = CategoryEntity.create(
    {
      name: 'Multa',
      transactionType: TransactionType.INCOME,
      description: 'Receita proveniente de multas aplicadas aos moradores',
    },
    'cat-002-multa',
  );

  // ================================
  // CATEGORIAS DE DESPESA (EXPENSE)
  // ================================

  /**
   * Pagamento de Funcionário - Salários e encargos trabalhistas
   */
  static readonly PAGAMENTO_FUNCIONARIO = CategoryEntity.create(
    {
      name: 'Pagamento de Funcionário',
      transactionType: TransactionType.EXPENSE,
      description:
        'Despesa com salários e encargos dos funcionários do condomínio',
    },
    'cat-003-pagamento-funcionario',
  );

  /**
   * Contas de Energia - Energia elétrica das áreas comuns
   */
  static readonly CONTAS_ENERGIA = CategoryEntity.create(
    {
      name: 'Contas de Energia',
      transactionType: TransactionType.EXPENSE,
      description:
        'Despesa com energia elétrica das áreas comuns do condomínio',
    },
    'cat-004-contas-energia',
  );

  /**
   * Manutenção Predial - Reparos e manutenção do edifício
   */
  static readonly MANUTENCAO_PREDIAL = CategoryEntity.create(
    {
      name: 'Manutenção Predial',
      transactionType: TransactionType.EXPENSE,
      description: 'Despesa com reparos e manutenção da estrutura do edifício',
    },
    'cat-005-manutencao-predial',
  );

  // ================================
  // MÉTODOS UTILITÁRIOS
  // ================================

  /**
   * Retorna todas as categorias de receita (INCOME)
   */
  static getAllIncomeCategories(): CategoryEntity[] {
    return [this.TAXA_CONDOMINIO, this.MULTA];
  }

  /**
   * Retorna todas as categorias de despesa (EXPENSE)
   */
  static getAllExpenseCategories(): CategoryEntity[] {
    return [
      this.PAGAMENTO_FUNCIONARIO,
      this.CONTAS_ENERGIA,
      this.MANUTENCAO_PREDIAL,
    ];
  }

  /**
   * Retorna todas as categorias do sistema
   */
  static getAllCategories(): CategoryEntity[] {
    return [
      ...this.getAllIncomeCategories(),
      ...this.getAllExpenseCategories(),
    ];
  }

  /**
   * Busca uma categoria por ID
   */
  static getCategoryById(id: string): CategoryEntity | undefined {
    return this.getAllCategories().find(category => category.id === id);
  }

  /**
   * Busca uma categoria por nome
   */
  static getCategoryByName(name: string): CategoryEntity | undefined {
    return this.getAllCategories().find(
      category => category.name.toLowerCase() === name.toLowerCase(),
    );
  }

  /**
   * Retorna categorias por tipo de transação
   */
  static getCategoriesByType(type: TransactionType): CategoryEntity[] {
    return this.getAllCategories().filter(
      category => category.transactionType === type,
    );
  }

  /**
   * Verifica se uma categoria é padrão do sistema
   */
  static isDefaultCategory(categoryId: string): boolean {
    return this.getAllCategories().some(category => category.id === categoryId);
  }

  /**
   * Retorna os dados das categorias em formato de objeto para seeding/migration
   */
  static getSeederData() {
    return this.getAllCategories().map(category => ({
      id: category.id,
      name: category.name,
      transactionType: category.transactionType,
      description: category.description,
    }));
  }
}

/**
 * IDs das categorias padrão para referência rápida
 */
export const DEFAULT_CATEGORY_IDS = {
  TAXA_CONDOMINIO: 'cat-001-taxa-condominio',
  MULTA: 'cat-002-multa',
  PAGAMENTO_FUNCIONARIO: 'cat-003-pagamento-funcionario',
  CONTAS_ENERGIA: 'cat-004-contas-energia',
  MANUTENCAO_PREDIAL: 'cat-005-manutencao-predial',
} as const;

/**
 * Nomes das categorias padrão para referência rápida
 */
export const DEFAULT_CATEGORY_NAMES = {
  TAXA_CONDOMINIO: 'Taxa de Condomínio',
  MULTA: 'Multa',
  PAGAMENTO_FUNCIONARIO: 'Pagamento de Funcionário',
  CONTAS_ENERGIA: 'Contas de Energia',
  MANUTENCAO_PREDIAL: 'Manutenção Predial',
} as const;
