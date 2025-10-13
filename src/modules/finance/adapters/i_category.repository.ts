import BaseRepository from '@/core/interface/base_repository';
import CategoryEntity from '@/modules/finance/domain/entities/category.entity';
import CategoryModel from '@/modules/finance/infra/models/category.model';

export default interface ICategoryRepository
  extends BaseRepository<CategoryEntity, CategoryModel> {}
