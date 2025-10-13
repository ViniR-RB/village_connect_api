import { BaseModelIdUuidCreated } from '@/core/models/base_models';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import { Column, Entity } from 'typeorm';

@Entity('categories')
export default class CategoryModel extends BaseModelIdUuidCreated {
  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'enum',
    enum: TransactionType,
    nullable: false,
    name: 'transaction_type',
  })
  transactionType: TransactionType;

  @Column({
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  description: string;
}
