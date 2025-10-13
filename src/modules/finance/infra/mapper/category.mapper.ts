import { BaseMapper } from '@/core/models/base_mapper';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import CategoryModel from '@/modules/finance/infra/models/category.model';

export default abstract class CategoryMapper extends BaseMapper<
  CategoryEntity,
  CategoryModel
> {
  static toEntity(model: CategoryModel): CategoryEntity {
    return CategoryEntity.fromData({
      id: model.id,
      name: model.name,
      transactionType: model.transactionType,
      description: model.description,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }

  static toModel(entity: CategoryEntity): Partial<CategoryModel> {
    return {
      id: entity.id,
      name: entity.name,
      transactionType: entity.transactionType,
      description: entity.description,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
