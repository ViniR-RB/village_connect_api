import { BaseModelIdUuidCreated } from '@/core/models/base_models';
import ReservationStatus from '@/modules/condominium/domain/entities/reservation_status';
import UserModel from '@/modules/users/infra/models/user.model';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity({ name: 'reservations' })
export default class ReservationModel extends BaseModelIdUuidCreated {
  @Column({ name: 'common_area_id' })
  commonAreaId: string;

  @ManyToOne(() => UserModel, user => user.id, {
    nullable: true,
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: UserModel | null;

  @Column({ name: 'user_id', nullable: true })
  userId: number | null;

  @Column({ name: 'start_reservation_date', type: 'timestamp' })
  startReservationDate: Date;

  @Column({ name: 'end_reservation_date', type: 'timestamp' })
  endReservationDate: Date;

  @Column({ name: 'status', type: 'enum', enum: ReservationStatus })
  status: ReservationStatus;

  @Column({ name: 'notes', type: 'text', nullable: true })
  notes: string | null;
}
