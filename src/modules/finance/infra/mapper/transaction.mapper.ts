import { BaseMapper } from '@/core/models/base_mapper';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionModel from '@/modules/finance/infra/models/transaction.model';

export default abstract class TransactionMapper extends BaseMapper<
  TransactionEntity,
  TransactionModel
> {
  static toEntity(model: TransactionModel): TransactionEntity {
    return TransactionEntity.fromData({
      id: model.id,
      description: model.description,
      type: model.type,
      categoryId: model.categoryId,
      payerId: model.payerId,
      amount: Number(model.amount),
      attachments: model.attachments,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }

  static toModel(entity: TransactionEntity): Partial<TransactionModel> {
    return {
      id: entity.id,
      description: entity.description,
      type: entity.type,
      categoryId: entity.categoryId,
      payerId: entity.payerId,
      amount: entity.amount,
      attachments: entity.attachments,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
