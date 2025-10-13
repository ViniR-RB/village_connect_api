import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, EntityNotFoundError, Repository } from 'typeorm';
import IReservationRepository from '../../adapters/i_reservation_repository';
import ReservationEntity from '../../domain/entities/reservation.entity';
import ReservationMapper from '../mapper/reservation.mapper';
import ReservationModel from '../models/reservation.model';

export default class ReservationRepository implements IReservationRepository {
  constructor(
    @InjectRepository(ReservationModel)
    private reservationRepository: Repository<ReservationModel>,
  ) {}

  async save(
    reservation: ReservationEntity,
  ): AsyncResult<AppException, ReservationEntity> {
    try {
      const reservationModel = ReservationMapper.toModel(reservation);
      const savedModel =
        await this.reservationRepository.save(reservationModel);
      return right(ReservationMapper.toEntity(savedModel));
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to save reservation: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findById(id: string): AsyncResult<AppException, ReservationEntity> {
    try {
      const reservationModel = await this.reservationRepository.findOneOrFail({
        where: { id },
      });
      return right(ReservationMapper.toEntity(reservationModel));
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        return left(
          new ServiceException(`Reservation with id "${id}" not found`),
        );
      }
      return left(
        new ServiceException(
          `Failed to find reservation: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findByUserId(
    userId: number,
  ): AsyncResult<AppException, ReservationEntity[]> {
    try {
      const reservationModels = await this.reservationRepository.find({
        where: { userId },
        order: { startReservationDate: 'ASC' },
      });
      const reservations = reservationModels.map(ReservationMapper.toEntity);
      return right(reservations);
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to find reservations by user: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findByCommonAreaId(
    commonAreaId: string,
  ): AsyncResult<AppException, ReservationEntity[]> {
    try {
      const reservationModels = await this.reservationRepository.find({
        where: { commonAreaId },
        order: { startReservationDate: 'ASC' },
      });
      const reservations = reservationModels.map(ReservationMapper.toEntity);
      return right(reservations);
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to find reservations by common area: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findByCommonAreaAndDateRange(
    commonAreaId: string,
    startDate: Date,
    endDate: Date,
  ): AsyncResult<AppException, ReservationEntity[]> {
    try {
      const reservationModels = await this.reservationRepository.find({
        where: {
          commonAreaId,
          startReservationDate: Between(startDate, endDate),
        },
        order: { startReservationDate: 'ASC' },
      });
      const reservations = reservationModels.map(ReservationMapper.toEntity);
      return right(reservations);
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to find reservations by date range: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async update(
    reservation: ReservationEntity,
  ): AsyncResult<AppException, ReservationEntity> {
    try {
      const reservationModel = ReservationMapper.toModel(reservation);
      await this.reservationRepository.update(reservation.id, reservationModel);

      const updatedModel = await this.reservationRepository.findOneOrFail({
        where: { id: reservation.id },
      });

      return right(ReservationMapper.toEntity(updatedModel));
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to update reservation: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async delete(id: string): AsyncResult<AppException, void> {
    try {
      await this.reservationRepository.delete(id);
      return right(undefined);
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to delete reservation: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }
}
