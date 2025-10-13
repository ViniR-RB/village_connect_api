import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import ReservationEntity from '../domain/entities/reservation.entity';

export default interface IReservationRepository {
  save(
    reservation: ReservationEntity,
  ): AsyncResult<AppException, ReservationEntity>;
  findById(id: string): AsyncResult<AppException, ReservationEntity>;
  findByUserId(userId: number): AsyncResult<AppException, ReservationEntity[]>;
  findByCommonAreaId(
    commonAreaId: string,
  ): AsyncResult<AppException, ReservationEntity[]>;
  findByCommonAreaAndDateRange(
    commonAreaId: string,
    startDate: Date,
    endDate: Date,
  ): AsyncResult<AppException, ReservationEntity[]>;
  update(
    reservation: ReservationEntity,
  ): AsyncResult<AppException, ReservationEntity>;
  delete(id: string): AsyncResult<AppException, void>;
}
