import { BaseMapper } from '@/core/models/base_mapper';
import UserEntity from '@/modules/users/domain/entities/user.entity';
import UserModel from '@/modules/users/infra/models/user.model';

export default abstract class UserMapper extends BaseMapper<
  UserEntity,
  UserModel
> {
  static toEntity(model: UserModel): UserEntity {
    return UserEntity.fromData({
      id: model.id,
      name: model.name,
      email: model.email,
      role: model.role,
      password: model.password || '',
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }
  static toModel(entity: UserEntity): Partial<UserModel> {
    return {
      ...entity.toObject(),
    };
  }
}
