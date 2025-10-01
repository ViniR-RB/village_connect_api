import UseCase from '@/core/interface/use_case';
import UserEntity from '@/modules/users/domain/entities/user.entity';
import UserRoles from '@/modules/users/domain/entities/user_roles';

export default interface ICreateUserUseCase
  extends UseCase<CreateUserParam, CreateUserResponse> {}

export interface CreateUserParam {
  name: string;
  role: UserRoles;
  email: string;
  password: string;
}

export class CreateUserResponse {
  constructor(public readonly userEntity: UserEntity) {}

  fromResponse() {
    return {
      ...this.userEntity.toObject(),
      password: '',
    };
  }
}
