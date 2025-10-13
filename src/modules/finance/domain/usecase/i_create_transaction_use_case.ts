import BaseFileInterface from '@/core/interface/base_file_interface';
import UseCase from '@/core/interface/use_case';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';

export default interface ICreateTransactionUseCase
  extends UseCase<CreateTransactionParam, CreateTransactionResponse> {}

export interface CreateTransactionParam {
  description: string;
  categoryId: string;
  amount: number;
  payerId: number | null;
  attachments?: BaseFileInterface[];
}

export class CreateTransactionResponse {
  constructor(public readonly transactionEntity: TransactionEntity) {}

  fromResponse() {
    return this.transactionEntity.toObject();
  }
}
