import Formmaters from '@/core/formmaters/formmaters';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'common_areas' })
export default class CommonAreaModel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    name: 'name',
    unique: true,
    transformer: {
      to: (value: string) => value.trim().toLowerCase(),
      from: (value: string) => Formmaters.capitalizeWords(value.trim()),
    },
  })
  name: string;

  @Column({ name: 'description', type: 'text' })
  description: string;

  @Column({ name: 'capacity' })
  capacity: number;

  @Column({ name: 'usage_rules', type: 'text', nullable: true })
  usageRules?: string;

  @Column({ name: 'min_reservation_hours' })
  minReservationHours: number;

  @Column({ name: 'max_reservation_hours' })
  maxReservationHours: number;

  @Column({ name: 'availability', type: 'json' })
  availability: object;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
