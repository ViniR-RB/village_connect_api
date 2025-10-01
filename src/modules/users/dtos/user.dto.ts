import UserRoles from '@/modules/users/domain/entities/user_roles';
import {
  IsDate,
  IsEmail,
  IsEnum,
  IsNumber,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export default class UserDto {
  @IsNumber()
  id: number;

  @IsString()
  @MinLength(3)
  name: string;

  @IsEmail()
  @IsString()
  email: string;

  @IsEnum(UserRoles)
  role: UserRoles;

  @IsString()
  @Length(6)
  password: string;

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}
