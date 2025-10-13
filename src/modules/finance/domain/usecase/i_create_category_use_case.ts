import UseCase from '@/core/interface/use_case';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';

export default interface ICreateCategoryUseCase
  extends UseCase<CreateCategoryParam, CreateCategoryResponse> {}

export interface CreateCategoryParam {
  name: string;
  transactionType: TransactionType;
  description: string;
}

export class CreateCategoryResponse {
  constructor(public readonly categoryEntity: CategoryEntity) {}

  fromResponse() {
    return this.categoryEntity.toObject();
  }
}
