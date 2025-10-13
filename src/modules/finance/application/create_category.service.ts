import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ICategoryRepository from '@/modules/finance/adapters/i_category.repository';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import ICreateCategoryUseCase, {
  CreateCategoryParam,
  CreateCategoryResponse,
} from '@/modules/finance/domain/usecase/i_create_category_use_case';

export default class CreateCategoryService implements ICreateCategoryUseCase {
  constructor(private readonly categoryRepository: ICategoryRepository) {}

  async execute(
    param: CreateCategoryParam,
  ): AsyncResult<AppException, CreateCategoryResponse> {
    try {
      // Criar a entidade de categoria
      const categoryEntity = CategoryEntity.create({
        name: param.name,
        transactionType: param.transactionType,
        description: param.description,
      });

      const saveResult = await this.categoryRepository.save(categoryEntity);

      if (saveResult.isLeft()) {
        return left(new ServiceException('Failed to save category'));
      }

      const savedCategory = saveResult.value;

      return right(new CreateCategoryResponse(savedCategory));
    } catch (error) {
      return left(
        new ServiceException(
          `Unexpected error during category creation: ${error.message}`,
        ),
      );
    }
  }
}
