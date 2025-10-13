import UseCase from '@/core/interface/use_case';
import ReservationEntity from '@/modules/condominium/domain/entities/reservation.entity';

export interface CreateReservationParam {
  commonAreaId: string;
  userId: number;
  startReservationDate: Date;
  endReservationDate: Date;
  notes: string | null;
}

export class CreateReservationResponse {
  constructor(public reservation: ReservationEntity) {}

  fromResponse() {
    return this.reservation.toObject();
  }
}

export default interface ICreateReservationUseCase
  extends UseCase<CreateReservationParam, CreateReservationResponse> {}
