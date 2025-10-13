import { BaseModelIdUuidCreated } from '@/core/models/base_models';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import CategoryModel from '@/modules/finance/infra/models/category.model';
import UserModel from '@/modules/users/infra/models/user.model';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('transactions')
export default class TransactionModel extends BaseModelIdUuidCreated {
  @Column({
    type: 'varchar',
    length: 500,
    nullable: false,
  })
  description: string;

  @Column({
    type: 'enum',
    enum: TransactionType,
    nullable: false,
  })
  type: TransactionType;

  @Column({
    type: 'uuid',
    nullable: false,
    name: 'category_id',
  })
  categoryId: string;

  @ManyToOne(() => CategoryModel)
  @JoinColumn({ name: 'category_id' })
  category: CategoryModel;

  @ManyToOne(() => UserModel, user => user.id, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'payer_id' })
  payer: UserModel | null;

  @Column({
    type: 'integer',
    nullable: true,
    name: 'payer_id',
  })
  payerId: number | null;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  amount: number;

  @Column({
    type: 'jsonb',
    nullable: true,
    default: [],
  })
  attachments: Array<{
    fileName: string;
    url: string;
  }>;
}
