import UserRoles from '@/modules/users/domain/entities/user_roles';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'users' })
export default class UserModel {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'password', select: false })
  password?: string;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'name' })
  name: string;

  @Column({ name: 'role', type: 'enum', enum: UserRoles })
  role: UserRoles;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
