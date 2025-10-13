import CoreModule from '@/core/core_module';
import AuthModule from '@/modules/auth/auth.module';
import ICategoryRepository from '@/modules/finance/adapters/i_category.repository';
import CreateCategoryService from '@/modules/finance/application/create_category.service';
import CategoryController from '@/modules/finance/controller/category.controller';
import CategoryModel from '@/modules/finance/infra/models/category.model';
import CategoryRepository from '@/modules/finance/infra/repositories/category.repository';
import {
  CATEGORY_REPOSITORY,
  CREATE_CATEGORY_SERVICE,
} from '@/modules/finance/symbols';
import { Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryModel]), AuthModule, CoreModule],
  controllers: [CategoryController],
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
  ],
})
export default class FinanceModule {}
