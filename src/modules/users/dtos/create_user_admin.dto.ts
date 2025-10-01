import UserRoles from '@/modules/users/domain/entities/user_roles';
import CreateUserDto from '@/modules/users/dtos/create_user.dto';
import { Equals, IsEnum } from 'class-validator';

export default class CreateUserAdminDto extends CreateUserDto {
  @IsEnum(UserRoles)
  @Equals(UserRoles.ADMIN)
  declare role: UserRoles;
}
