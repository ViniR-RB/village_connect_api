import { Attachment } from '@/core/value_objects/attachments';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import { DefaultCategories } from './category.constants';

/**
 * Transações padrão do sistema financeiro do condomínio
 * Estas transações são exemplos pré-definidos e podem ser utilizadas em toda a aplicação
 */
export class DefaultTransactions {
  // ================================
  // TRANSAÇÕES DE RECEITA (INCOME)
  // ================================

  /**
   * Recebimento de Taxa de Condomínio - Exemplo de receita mensal
   */
  static readonly RECEBIMENTO_TAXA_CONDOMINIO = TransactionEntity.create(
    {
      description: 'Recebimento da taxa de condomínio - Apartamento 101',
      payerId: 101,
      amount: 450.0,
      attachments: [
        new Attachment(
          'comprovante-pagamento-apt-101.pdf',
          'https://storage.example.com/comprovante-apt-101.pdf',
        ),
      ],
    },
    DefaultCategories.TAXA_CONDOMINIO.id,
    DefaultCategories.TAXA_CONDOMINIO.transactionType,
    'txn-001-taxa-condominio-apt-101',
  );

  /**
   * Multa por Atraso - Exemplo de receita por penalidade
   */
  static readonly MULTA_ATRASO_PAGAMENTO = TransactionEntity.create(
    {
      description:
        'Multa por atraso no pagamento da taxa de condomínio - Apartamento 205',
      payerId: 205,
      amount: 150.0,
      attachments: [
        new Attachment(
          'notificacao-multa-apt-205.pdf',
          'https://storage.example.com/multa-apt-205.pdf',
        ),
      ],
    },
    DefaultCategories.MULTA.id,
    DefaultCategories.MULTA.transactionType,
    'txn-002-multa-atraso-apt-205',
  );

  /**
   * Multa por Uso Inadequado - Exemplo de receita por infração
   */
  static readonly MULTA_USO_INADEQUADO = TransactionEntity.create(
    {
      description:
        'Multa por utilização inadequada do salão de festas - Apartamento 302',
      payerId: 302,
      amount: 300.0,
      attachments: [
        new Attachment(
          'relatorio-ocorrencia.pdf',
          'https://storage.example.com/ocorrencia-apt-302.pdf',
        ),
        new Attachment(
          'fotos-danos-salao.pdf',
          'https://storage.example.com/fotos-danos.pdf',
        ),
      ],
    },
    DefaultCategories.MULTA.id,
    DefaultCategories.MULTA.transactionType,
    'txn-003-multa-salao-apt-302',
  );

  // ================================
  // TRANSAÇÕES DE DESPESA (EXPENSE)
  // ================================

  /**
   * Pagamento de Salário - Porteiro
   */
  static readonly PAGAMENTO_PORTEIRO = TransactionEntity.create(
    {
      description: 'Pagamento salário porteiro João Silva - Outubro 2025',
      payerId: null,
      amount: 2500.0,
      attachments: [
        new Attachment(
          'holerite-joao-outubro-2025.pdf',
          'https://storage.example.com/holerite-joao-out25.pdf',
        ),
        new Attachment(
          'comprovante-deposito-joao.pdf',
          'https://storage.example.com/deposito-joao-out25.pdf',
        ),
      ],
    },
    DefaultCategories.PAGAMENTO_FUNCIONARIO.id,
    DefaultCategories.PAGAMENTO_FUNCIONARIO.transactionType,
    'txn-004-salario-porteiro-outubro',
  );

  /**
   * Pagamento de Salário - Faxineira
   */
  static readonly PAGAMENTO_FAXINEIRA = TransactionEntity.create(
    {
      description: 'Pagamento salário faxineira Maria Santos - Outubro 2025',
      payerId: null,
      amount: 1800.0,
      attachments: [
        new Attachment(
          'holerite-maria-outubro-2025.pdf',
          'https://storage.example.com/holerite-maria-out25.pdf',
        ),
        new Attachment(
          'recibo-maria-outubro.pdf',
          'https://storage.example.com/recibo-maria-out25.pdf',
        ),
      ],
    },
    DefaultCategories.PAGAMENTO_FUNCIONARIO.id,
    DefaultCategories.PAGAMENTO_FUNCIONARIO.transactionType,
    'txn-005-salario-faxineira-outubro',
  );

  /**
   * Conta de Energia Elétrica - Áreas Comuns
   */
  static readonly CONTA_ENERGIA_SETEMBRO = TransactionEntity.create(
    {
      description:
        'Conta de energia elétrica - Setembro 2025 - Áreas comuns (portaria, elevadores, garagem)',
      payerId: null,
      amount: 850.75,
      attachments: [
        new Attachment(
          'conta-energia-setembro-2025.pdf',
          'https://storage.example.com/energia-set25.pdf',
        ),
      ],
    },
    DefaultCategories.CONTAS_ENERGIA.id,
    DefaultCategories.CONTAS_ENERGIA.transactionType,
    'txn-006-energia-setembro-2025',
  );

  /**
   * Manutenção do Elevador
   */
  static readonly MANUTENCAO_ELEVADOR = TransactionEntity.create(
    {
      description:
        'Reparo no elevador - Substituição de cabo de aço e revisão geral',
      payerId: null,
      amount: 4500.0,
      attachments: [
        new Attachment(
          'orcamento-elevador-outubro.pdf',
          'https://storage.example.com/orcamento-elevador.pdf',
        ),
        new Attachment(
          'nota-fiscal-elevador.pdf',
          'https://storage.example.com/nf-elevador.pdf',
        ),
        new Attachment(
          'laudo-tecnico-elevador.pdf',
          'https://storage.example.com/laudo-elevador.pdf',
        ),
      ],
    },
    DefaultCategories.MANUTENCAO_PREDIAL.id,
    DefaultCategories.MANUTENCAO_PREDIAL.transactionType,
    'txn-007-manutencao-elevador',
  );

  /**
   * Reforma da Piscina
   */
  static readonly REFORMA_PISCINA = TransactionEntity.create(
    {
      description:
        'Reforma da piscina - Troca de azulejos e sistema de filtragem',
      payerId: null,
      amount: 8900.0,
      attachments: [
        new Attachment(
          'projeto-reforma-piscina.pdf',
          'https://storage.example.com/projeto-piscina.pdf',
        ),
        new Attachment(
          'orcamento-piscina-aprovado.pdf',
          'https://storage.example.com/orcamento-piscina.pdf',
        ),
      ],
    },
    DefaultCategories.MANUTENCAO_PREDIAL.id,
    DefaultCategories.MANUTENCAO_PREDIAL.transactionType,
    'txn-008-reforma-piscina',
  );

  // ================================
  // MÉTODOS UTILITÁRIOS
  // ================================

  /**
   * Retorna todas as transações de receita (INCOME)
   */
  static getAllIncomeTransactions(): TransactionEntity[] {
    return [
      this.RECEBIMENTO_TAXA_CONDOMINIO,
      this.MULTA_ATRASO_PAGAMENTO,
      this.MULTA_USO_INADEQUADO,
    ];
  }

  /**
   * Retorna todas as transações de despesa (EXPENSE)
   */
  static getAllExpenseTransactions(): TransactionEntity[] {
    return [
      this.PAGAMENTO_PORTEIRO,
      this.PAGAMENTO_FAXINEIRA,
      this.CONTA_ENERGIA_SETEMBRO,
      this.MANUTENCAO_ELEVADOR,
      this.REFORMA_PISCINA,
    ];
  }

  /**
   * Retorna todas as transações do sistema
   */
  static getAllTransactions(): TransactionEntity[] {
    return [
      ...this.getAllIncomeTransactions(),
      ...this.getAllExpenseTransactions(),
    ];
  }

  /**
   * Busca uma transação por ID
   */
  static getTransactionById(id: string): TransactionEntity | undefined {
    return this.getAllTransactions().find(transaction => transaction.id === id);
  }

  /**
   * Busca transações por descrição (busca parcial, case insensitive)
   */
  static getTransactionsByDescription(searchTerm: string): TransactionEntity[] {
    return this.getAllTransactions().filter(transaction =>
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }

  /**
   * Retorna transações por tipo de transação
   */
  static getTransactionsByType(type: TransactionType): TransactionEntity[] {
    return this.getAllTransactions().filter(
      transaction => transaction.type === type,
    );
  }

  /**
   * Retorna transações por categoria
   */
  static getTransactionsByCategoryId(categoryId: string): TransactionEntity[] {
    return this.getAllTransactions().filter(
      transaction => transaction.categoryId === categoryId,
    );
  }

  /**
   * Verifica se uma transação é padrão do sistema
   */
  static isDefaultTransaction(transactionId: string): boolean {
    return this.getAllTransactions().some(
      transaction => transaction.id === transactionId,
    );
  }

  /**
   * Retorna os dados das transações em formato de objeto para seeding/migration
   */
  static getSeederData() {
    return this.getAllTransactions().map(transaction => ({
      id: transaction.id,
      description: transaction.description,
      type: transaction.type,
      categoryId: transaction.categoryId,
      attachments: transaction.attachments.map(attachment => ({
        fileName: attachment.fileName,
        url: attachment.url,
      })),
    }));
  }

  /**
   * Retorna estatísticas básicas das transações
   */
  static getTransactionStats() {
    const allTransactions = this.getAllTransactions();
    const incomeTransactions = this.getAllIncomeTransactions();
    const expenseTransactions = this.getAllExpenseTransactions();

    return {
      total: allTransactions.length,
      income: incomeTransactions.length,
      expense: expenseTransactions.length,
      withAttachments: allTransactions.filter(t => t.attachments.length > 0)
        .length,
      withoutAttachments: allTransactions.filter(
        t => t.attachments.length === 0,
      ).length,
      averageAttachmentsPerTransaction:
        allTransactions.reduce((sum, t) => sum + t.attachments.length, 0) /
        allTransactions.length,
    };
  }
}

/**
 * IDs das transações padrão para referência rápida
 */
export const DEFAULT_TRANSACTION_IDS = {
  RECEBIMENTO_TAXA_CONDOMINIO: 'txn-001-taxa-condominio-apt-101',
  MULTA_ATRASO_PAGAMENTO: 'txn-002-multa-atraso-apt-205',
  MULTA_USO_INADEQUADO: 'txn-003-multa-salao-apt-302',
  PAGAMENTO_PORTEIRO: 'txn-004-salario-porteiro-outubro',
  PAGAMENTO_FAXINEIRA: 'txn-005-salario-faxineira-outubro',
  CONTA_ENERGIA_SETEMBRO: 'txn-006-energia-setembro-2025',
  MANUTENCAO_ELEVADOR: 'txn-007-manutencao-elevador',
  REFORMA_PISCINA: 'txn-008-reforma-piscina',
} as const;

/**
 * Descrições das transações padrão para referência rápida
 */
export const DEFAULT_TRANSACTION_DESCRIPTIONS = {
  RECEBIMENTO_TAXA_CONDOMINIO:
    'Recebimento da taxa de condomínio - Apartamento 101',
  MULTA_ATRASO_PAGAMENTO:
    'Multa por atraso no pagamento da taxa de condomínio - Apartamento 205',
  MULTA_USO_INADEQUADO:
    'Multa por utilização inadequada do salão de festas - Apartamento 302',
  PAGAMENTO_PORTEIRO: 'Pagamento salário porteiro João Silva - Outubro 2025',
  PAGAMENTO_FAXINEIRA:
    'Pagamento salário faxineira Maria Santos - Outubro 2025',
  CONTA_ENERGIA_SETEMBRO:
    'Conta de energia elétrica - Setembro 2025 - Áreas comuns (portaria, elevadores, garagem)',
  MANUTENCAO_ELEVADOR:
    'Reparo no elevador - Substituição de cabo de aço e revisão geral',
  REFORMA_PISCINA:
    'Reforma da piscina - Troca de azulejos e sistema de filtragem',
} as const;
