import { Attachment } from '@/core/value_objects/attachments';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import TransactionDomainException from '@/modules/finance/exceptions/transaction_domain.exception';

interface TransactionEntityProps {
  id: string;
  description: string;
  type: TransactionType;
  categoryId: string;
  payerId: number | null;
  amount: number;
  attachments: Attachment[];
  createdAt: Date;
  updatedAt: Date;
}
export default class TransactionEntity {
  private constructor(private readonly props: TransactionEntityProps) {
    this.props = {
      id: props.id,
      description: props.description,
      type: props.type,
      categoryId: props.categoryId,
      payerId: props.payerId,
      amount: props.amount,
      attachments: props.attachments,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static create(
    props: Omit<
      TransactionEntityProps,
      'id' | 'createdAt' | 'updatedAt' | 'type' | 'categoryId'
    >,
    categoryId: CategoryEntity['id'],
    categoryTransactionType: CategoryEntity['transactionType'],
    id?: string,
  ) {
    if (categoryTransactionType === TransactionType.INCOME && !props.payerId) {
      throw new TransactionDomainException(
        'PayerId is required for INCOME transactions',
      );
    }

    if (props.amount <= 0) {
      throw new TransactionDomainException('Amount must be greater than zero');
    }

    const payerId =
      categoryTransactionType === TransactionType.INCOME ? props.payerId : null;

    return new TransactionEntity({
      id: id ?? crypto.randomUUID().toString(),
      description: props.description,
      attachments: props.attachments,
      type: categoryTransactionType,
      categoryId: categoryId,
      payerId: payerId,
      amount: props.amount,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromData(props: TransactionEntityProps) {
    return new TransactionEntity({
      id: props.id,
      description: props.description,
      attachments: props.attachments,
      payerId: props.payerId,
      amount: props.amount,
      type: props.type,
      categoryId: props.categoryId,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    });
  }

  get id() {
    return this.props.id;
  }

  get description() {
    return this.props.description;
  }
  get type() {
    return this.props.type;
  }
  get categoryId() {
    return this.props.categoryId;
  }
  get payerId() {
    return this.props.payerId;
  }
  get amount() {
    return this.props.amount;
  }
  get attachments() {
    return this.props.attachments;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }

  toObject() {
    return {
      id: this.id,
      description: this.description,
      categoryId: this.categoryId,
      payerId: this.payerId,
      amount: this.amount,
      attachments: this.attachments,
      type: this.type,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
