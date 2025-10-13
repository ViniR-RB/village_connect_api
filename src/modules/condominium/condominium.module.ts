import CoreModule from '@/core/core_module';
import AuthModule from '@/modules/auth/auth.module';
import { Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import ICommonAreaRepository from './adapters/i_common_area_repository';
import CreateCommonAreaService from './application/create_common_area.service';
import CommonAreaController from './controller/common_area.controller';
import CommonAreaModel from './infra/models/common_area.model';
import CommonAreaRepository from './infra/repositories/common_area.repository';
import { COMMON_AREA_REPOSITORY, CREATE_COMMON_AREA_SERVICE } from './symbols';

@Module({
  imports: [
    CoreModule,
    TypeOrmModule.forFeature([CommonAreaModel]),
    AuthModule,
  ],
  controllers: [CommonAreaController],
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
