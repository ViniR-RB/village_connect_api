import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ICategoryRepository from '@/modules/finance/adapters/i_category.repository';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import CategoryRepositoryException from '@/modules/finance/exceptions/category_repository.exception';
import CategoryMapper from '@/modules/finance/infra/mapper/category.mapper';
import CategoryModel from '@/modules/finance/infra/models/category.model';
import { Repository } from 'typeorm';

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
}
