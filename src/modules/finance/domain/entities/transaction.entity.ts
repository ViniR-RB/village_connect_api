import { Attachment } from '@/core/value_objects/attachments';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';

interface TransactionEntityProps {
  id: string;
  description: string;
  type: TransactionType;
  categoryId: string;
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
    return new TransactionEntity({
      id: id ?? crypto.randomUUID().toString(),
      description: props.description,
      attachments: props.attachments,
      type: categoryTransactionType,
      categoryId: categoryId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromData(props: TransactionEntityProps) {
    return new TransactionEntity({
      id: props.id,
      description: props.description,
      attachments: props.attachments,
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
      type: this.type,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
