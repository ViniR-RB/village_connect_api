import CoreModule from '@/core/core_module';
import AuthModule from '@/modules/auth/auth.module';
import { Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import ICommonAreaRepository from './adapters/i_common_area_repository';
import IReservationRepository from './adapters/i_reservation_repository';
import CreateCommonAreaService from './application/create_common_area.service';
import CreateReservationService from './application/create_reservation.service';
import CommonAreaController from './controller/common_area.controller';
import ReservationController from './controller/reservation.controller';
import CommonAreaModel from './infra/models/common_area.model';
import ReservationModel from './infra/models/reservation.model';
import CommonAreaRepository from './infra/repositories/common_area.repository';
import ReservationRepository from './infra/repositories/reservation.repository';
import {
  COMMON_AREA_REPOSITORY,
  CREATE_COMMON_AREA_SERVICE,
  CREATE_RESERVATION_SERVICE,
  RESERVATION_REPOSITORY,
} from './symbols';

@Module({
  imports: [
    CoreModule,
    TypeOrmModule.forFeature([CommonAreaModel, ReservationModel]),
    AuthModule,
  ],
  controllers: [CommonAreaController, ReservationController],
  providers: [
    {
      inject: [getRepositoryToken(CommonAreaModel)],
      provide: COMMON_AREA_REPOSITORY,
      useFactory: (commonAreaRepository: Repository<CommonAreaModel>) =>
        new CommonAreaRepository(commonAreaRepository),
    },
    {
      inject: [COMMON_AREA_REPOSITORY],
      provide: CREATE_COMMON_AREA_SERVICE,
      useFactory: (commonAreaRepository: ICommonAreaRepository) =>
        new CreateCommonAreaService(commonAreaRepository),
    },
    {
      inject: [getRepositoryToken(ReservationModel)],
      provide: RESERVATION_REPOSITORY,
      useFactory: (reservationRepository: Repository<ReservationModel>) =>
        new ReservationRepository(reservationRepository),
    },
    {
      inject: [COMMON_AREA_REPOSITORY, RESERVATION_REPOSITORY],
      provide: CREATE_RESERVATION_SERVICE,
      useFactory: (
        commonAreaRepository: ICommonAreaRepository,
        reservationRepository: IReservationRepository,
      ) =>
        new CreateReservationService(
          commonAreaRepository,
          reservationRepository,
        ),
    },
  ],
  exports: [
    {
      inject: [getRepositoryToken(CommonAreaModel)],
      provide: COMMON_AREA_REPOSITORY,
      useFactory: (commonAreaRepository: Repository<CommonAreaModel>) =>
        new CommonAreaRepository(commonAreaRepository),
    },
    {
      inject: [COMMON_AREA_REPOSITORY],
      provide: CREATE_COMMON_AREA_SERVICE,
      useFactory: (commonAreaRepository: ICommonAreaRepository) =>
        new CreateCommonAreaService(commonAreaRepository),
    },
  ],
})
export default class CondominiumModule {}
