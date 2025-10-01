import UserRoles from '@/modules/users/domain/entities/user_roles';
import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: UserRoles[]) => SetMetadata('roles', roles);
