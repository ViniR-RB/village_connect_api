import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ICategoryRepository from '@/modules/finance/adapters/i_category.repository';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import CategoryRepositoryException from '@/modules/finance/exceptions/category_repository.exception';
import CategoryMapper from '@/modules/finance/infra/mapper/category.mapper';
import CategoryModel from '@/modules/finance/infra/models/category.model';
import { CategoryQueryOptions } from '@/modules/finance/infra/query/query_objects';
import { EntityNotFoundError, FindOneOptions, Repository } from 'typeorm';

export default class CategoryRepository implements ICategoryRepository {
  constructor(private readonly categoryModel: Repository<CategoryModel>) {}

  create(entity: CategoryEntity): CategoryModel {
    const category = this.categoryModel.create(CategoryMapper.toModel(entity));
    return category;
  }

  async save(
    entity: CategoryEntity,
  ): AsyncResult<AppException, CategoryEntity> {
    try {
      const category = await this.categoryModel.save(this.create(entity));

      return right(CategoryMapper.toEntity(category));
    } catch (error) {
      return left(
        new CategoryRepositoryException(ErrorMessages.UNEXPECTED_ERROR),
      );
    }
  }

  async findOne(
    query: CategoryQueryOptions,
  ): AsyncResult<AppException, CategoryEntity> {
    try {
      let options: FindOneOptions<CategoryModel> = {
        select: query.selectFields,
        relations: query.relations,
      };

      if (query.categoryId) {
        options.where = { id: query.categoryId };
      }
      const category = await this.categoryModel.findOneOrFail(options);

      return right(CategoryMapper.toEntity(category));
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        return left(new CategoryRepositoryException('Category not found', 404));
      }
      return left(
        new CategoryRepositoryException(
          ErrorMessages.UNEXPECTED_ERROR,
          500,
          error,
        ),
      );
    }
  }
}
