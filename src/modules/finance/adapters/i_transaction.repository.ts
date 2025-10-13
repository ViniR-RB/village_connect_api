import AppException from '@/core/exceptions/app_exception';
import BaseRepository from '@/core/interface/base_repository';
import AsyncResult from '@/core/types/async_result';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionModel from '@/modules/finance/infra/models/transaction.model';
import { TransactionQueryOptions } from '@/modules/finance/infra/query/query_objects';

export default interface ITransactionRepository
  extends BaseRepository<TransactionEntity, TransactionModel> {
  findOne(
    query: TransactionQueryOptions,
  ): AsyncResult<AppException, TransactionEntity>;
  findByDateRange(
    startDate: Date,
    endDate: Date,
  ): AsyncResult<AppException, TransactionEntity[]>;
}
