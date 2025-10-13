import AppException from '@/core/exceptions/app_exception';
import BaseRepository from '@/core/interface/base_repository';
import AsyncResult from '@/core/types/async_result';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import CategoryModel from '@/modules/finance/infra/models/category.model';
import { CategoryQueryOptions } from '@/modules/finance/infra/query/query_objects';

export default interface ICategoryRepository
  extends BaseRepository<CategoryEntity, CategoryModel> {
  findOne(
    query: CategoryQueryOptions,
  ): AsyncResult<AppException, CategoryEntity>;
}
