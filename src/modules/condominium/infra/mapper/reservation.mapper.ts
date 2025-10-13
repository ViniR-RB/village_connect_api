import { BaseMapper } from '@/core/models/base_mapper';
import ReservationEntity from '../../domain/entities/reservation.entity';
import ReservationModel from '../models/reservation.model';

export default abstract class ReservationMapper extends BaseMapper<
  ReservationEntity,
  ReservationModel
> {
  static toEntity(model: ReservationModel): ReservationEntity {
    return ReservationEntity.fromData({
      id: model.id,
      commonAreaId: model.commonAreaId,
      userId: model.userId,
      startReservationDate: model.startReservationDate,
      endReservationDate: model.endReservationDate,
      status: model.status,
      notes: model.notes,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }

  static toModel(entity: ReservationEntity): Partial<ReservationModel> {
    return {
      id: entity.id,
      commonAreaId: entity.commonAreaId,
      userId: entity.userId,
      startReservationDate: entity.startReservationDate,
      endReservationDate: entity.endReservationDate,
      status: entity.status,
      notes: entity.notes,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
