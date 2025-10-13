import CoreModule from '@/core/core_module';
import AuthModule from '@/modules/auth/auth.module';
import { IUploadFileUseCase } from '@/modules/file/domain/usecase/i_upload_file_use_case';
import FileModule from '@/modules/file/file.module';
import { UPLOAD_FILE_SERVICE } from '@/modules/file/symbols';
import ICategoryRepository from '@/modules/finance/adapters/i_category.repository';
import ITransactionRepository from '@/modules/finance/adapters/i_transaction.repository';
import CreateCategoryService from '@/modules/finance/application/create_category.service';
import CreateTransactionService from '@/modules/finance/application/create_transaction.service';
import GetFinanceSummaryService from '@/modules/finance/application/get_finance_summary.service';
import CategoryController from '@/modules/finance/controller/category.controller';
import TransactionController from '@/modules/finance/controller/transaction.controller';
import CategoryModel from '@/modules/finance/infra/models/category.model';
import TransactionModel from '@/modules/finance/infra/models/transaction.model';
import CategoryRepository from '@/modules/finance/infra/repositories/category.repository';
import TransactionRepository from '@/modules/finance/infra/repositories/transaction.repository';
import {
  CATEGORY_REPOSITORY,
  CREATE_CATEGORY_SERVICE,
  CREATE_TRANSACTION_SERVICE,
  GET_FINANCE_SUMMARY_SERVICE,
  TRANSACTION_REPOSITORY,
} from '@/modules/finance/symbols';
import { Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([CategoryModel, TransactionModel]),
    AuthModule,
    CoreModule,
    FileModule,
  ],
  controllers: [CategoryController, TransactionController],
  providers: [
    {
      provide: CATEGORY_REPOSITORY,
      inject: [getRepositoryToken(CategoryModel)],
      useFactory: (repository: Repository<CategoryModel>) =>
        new CategoryRepository(repository),
    },
    {
      provide: CREATE_CATEGORY_SERVICE,
      inject: [CATEGORY_REPOSITORY],
      useFactory: (categoryRepository: ICategoryRepository) =>
        new CreateCategoryService(categoryRepository),
    },
    {
      provide: TRANSACTION_REPOSITORY,
      inject: [getRepositoryToken(TransactionModel)],
      useFactory: (repository: Repository<TransactionModel>) =>
        new TransactionRepository(repository),
    },
    {
      provide: CREATE_TRANSACTION_SERVICE,
      inject: [
        TRANSACTION_REPOSITORY,
        CATEGORY_REPOSITORY,
        UPLOAD_FILE_SERVICE,
      ],
      useFactory: (
        transactionRepository: ITransactionRepository,
        categoryRepository: ICategoryRepository,
        uploadFileService: IUploadFileUseCase,
      ) =>
        new CreateTransactionService(
          transactionRepository,
          categoryRepository,
          uploadFileService,
        ),
    },
    {
      provide: GET_FINANCE_SUMMARY_SERVICE,
      inject: [TRANSACTION_REPOSITORY],
      useFactory: (transactionRepository: ITransactionRepository) =>
        new GetFinanceSummaryService(transactionRepository),
    },
  ],
})
export default class FinanceModule {}
