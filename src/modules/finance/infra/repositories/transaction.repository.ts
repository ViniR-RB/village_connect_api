import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ITransactionRepository from '@/modules/finance/adapters/i_transaction.repository';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import TransactionRepositoryException from '@/modules/finance/exceptions/transaction_repository.exception';
import TransactionMapper from '@/modules/finance/infra/mapper/transaction.mapper';
import TransactionModel from '@/modules/finance/infra/models/transaction.model';
import { TransactionQueryOptions } from '@/modules/finance/infra/query/query_objects';
import {
  Between,
  EntityNotFoundError,
  FindOneOptions,
  Repository,
} from 'typeorm';

export default class TransactionRepository implements ITransactionRepository {
  constructor(
    private readonly transactionModel: Repository<TransactionModel>,
  ) {}

  create(entity: TransactionEntity): TransactionModel {
    const transaction = this.transactionModel.create(
      TransactionMapper.toModel(entity),
    );
    return transaction;
  }

  async save(
    entity: TransactionEntity,
  ): AsyncResult<AppException, TransactionEntity> {
    try {
      const transaction = await this.transactionModel.save(this.create(entity));

      return right(TransactionMapper.toEntity(transaction));
    } catch (error) {
      return left(
        new TransactionRepositoryException(
          ErrorMessages.UNEXPECTED_ERROR,
          500,
          error,
        ),
      );
    }
  }

  async findOne(
    query: TransactionQueryOptions,
  ): AsyncResult<AppException, TransactionEntity> {
    try {
      let options: FindOneOptions<TransactionModel> = {
        select: query.selectFields,
        relations: query.relations,
      };

      if (query.transactionId) {
        options.where = { id: query.transactionId };
      }

      const transaction = await this.transactionModel.findOneOrFail(options);

      return right(TransactionMapper.toEntity(transaction));
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        return left(
          new TransactionRepositoryException('Transaction not found', 404),
        );
      }
      return left(
        new TransactionRepositoryException(
          ErrorMessages.UNEXPECTED_ERROR,
          500,
          error,
        ),
      );
    }
  }

  async findByDateRange(
    startDate: Date,
    endDate: Date,
  ): AsyncResult<AppException, TransactionEntity[]> {
    try {
      const transactions = await this.transactionModel.find({
        where: {
          createdAt: Between(startDate, endDate),
        },
        order: {
          createdAt: 'ASC',
        },
      });

      const entities = transactions.map(transaction =>
        TransactionMapper.toEntity(transaction),
      );

      return right(entities);
    } catch (error) {
      return left(
        new TransactionRepositoryException(
          ErrorMessages.UNEXPECTED_ERROR,
          500,
          error,
        ),
      );
    }
  }
}
