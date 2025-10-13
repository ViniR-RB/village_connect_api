import TransactionType from '@/modules/finance/domain/entities/transaction_type';

interface CategoryEntityProps {
  id: string;
  name: string;
  transactionType: TransactionType;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export default class CategoryEntity {
  private constructor(private readonly props: CategoryEntityProps) {
    {
      this.props = {
        id: props.id,
        name: props.name,
        transactionType: props.transactionType,
        description: props.description,
        createdAt: props.createdAt,
        updatedAt: props.updatedAt,
      };
    }
  }
  static create(
    props: Omit<CategoryEntityProps, 'id' | 'createdAt' | 'updatedAt'>,
    id?: string,
  ) {
    return new CategoryEntity({
      id: id ?? crypto.randomUUID().toString(),
      name: props.name,
      transactionType: props.transactionType,
      description: props.description,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  static fromData(props: CategoryEntityProps) {
    return new CategoryEntity({
      id: props.id,
      name: props.name,
      transactionType: props.transactionType,
      description: props.description,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    });
  }

  get id() {
    return this.props.id;
  }

  get name() {
    return this.props.name;
  }
  get transactionType() {
    return this.props.transactionType;
  }
  get description() {
    return this.props.description;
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
      name: this.name,
      transactionType: this.transactionType,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
