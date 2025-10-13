import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ICommonAreaRepository from '@/modules/condominium/adapters/i_common_area_repository';
import IReservationRepository from '@/modules/condominium/adapters/i_reservation_repository';
import ReservationEntity from '@/modules/condominium/domain/entities/reservation.entity';
import ReservationStatus from '@/modules/condominium/domain/entities/reservation_status';
import ICreateReservationUseCase, {
  CreateReservationParam,
  CreateReservationResponse,
} from '@/modules/condominium/domain/usecase/i_create_reservation_use_case';
import {
  COMMON_AREA_REPOSITORY,
  RESERVATION_REPOSITORY,
} from '@/modules/condominium/symbols';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export default class CreateReservationService
  implements ICreateReservationUseCase
{
  constructor(
    @Inject(COMMON_AREA_REPOSITORY)
    private readonly commonAreaRepository: ICommonAreaRepository,
    @Inject(RESERVATION_REPOSITORY)
    private readonly reservationRepository: IReservationRepository,
  ) {}

  async execute(
    param: CreateReservationParam,
  ): AsyncResult<AppException, CreateReservationResponse> {
    try {
      // Buscar a área comum para obter as regras de reserva
      const commonAreaResult = await this.commonAreaRepository.findById(
        param.commonAreaId,
      );

      if (commonAreaResult.isLeft()) {
        return left(
          new ServiceException(
            `Common area with ID "${param.commonAreaId}" not found`,
          ),
        );
      }

      const commonArea = commonAreaResult.value;

      const existingReservationsResult =
        await this.reservationRepository.findByCommonAreaAndDateRange(
          param.commonAreaId,
          param.startReservationDate,
          param.endReservationDate,
        );

      if (existingReservationsResult.isLeft()) {
        return left(existingReservationsResult.value);
      }

      const conflictingReservations = existingReservationsResult.value.filter(
        reservation =>
          reservation.status === ReservationStatus.CONFIRMED ||
          reservation.status === ReservationStatus.PENDING,
      );

      if (conflictingReservations.length > 0) {
        return left(
          new ServiceException(
            'There is already a reservation for this time slot',
          ),
        );
      }

      const reservation = ReservationEntity.create({
        commonAreaId: param.commonAreaId,
        userId: param.userId,
        startReservationDate: param.startReservationDate,
        endReservationDate: param.endReservationDate,
        status: ReservationStatus.PENDING,
        notes: param.notes,
        commonAreaAvailability: commonArea.availability,
        minReservationHours: commonArea.minReservationHours,
        maxReservationHours: commonArea.maxReservationHours,
      });

      // Salvar no repositório
      const savedReservation =
        await this.reservationRepository.save(reservation);

      if (savedReservation.isLeft()) {
        return left(savedReservation.value);
      }

      return right(new CreateReservationResponse(savedReservation.value));
    } catch (error) {
      if (error instanceof AppException) {
        return left(error);
      }

      return left(
        new ServiceException(ErrorMessages.UNEXPECTED_ERROR, 500, error),
      );
    }
  }
}
