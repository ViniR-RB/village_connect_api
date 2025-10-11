import CoreModule from '@/core/core_module';
import IAnnouncementRepository from '@/modules/announcement/adapters/i_annoucement.repository';
import CreateAnnouncementService from '@/modules/announcement/application/create_announcement.service';
import AnnouncementController from '@/modules/announcement/controller/announcement.controller';
import AnnoucementModel from '@/modules/announcement/infra/models/annoucement.model';
import AnnoucementRepository from '@/modules/announcement/infra/repositories/annoucement.repository';
import {
  ANNOUNCEMENT_REPOSITORY,
  CREATE_ANNOUNCEMENT_SERVICE,
} from '@/modules/announcement/symbols';
import AuthModule from '@/modules/auth/auth.module';
import { IUploadFileUseCase } from '@/modules/file/domain/usecase/i_upload_file_use_case';
import FileModule from '@/modules/file/file.module';
import { UPLOAD_FILE_SERVICE } from '@/modules/file/symbols';
import { Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([AnnoucementModel]),
    FileModule,
    AuthModule,
    CoreModule,
  ],
  controllers: [AnnouncementController],
  providers: [
    {
      provide: ANNOUNCEMENT_REPOSITORY,
      inject: [getRepositoryToken(AnnoucementModel)],
      useFactory: (repository: Repository<AnnoucementModel>) =>
        new AnnoucementRepository(repository),
    },
    {
      provide: CREATE_ANNOUNCEMENT_SERVICE,
      inject: [ANNOUNCEMENT_REPOSITORY, UPLOAD_FILE_SERVICE],
      useFactory: (
        announcementRepository: IAnnouncementRepository,
        uploadFileService: IUploadFileUseCase,
      ) =>
        new CreateAnnouncementService(
          announcementRepository,
          uploadFileService,
        ),
    },
  ],
  exports: [ANNOUNCEMENT_REPOSITORY, CREATE_ANNOUNCEMENT_SERVICE],
})
export default class AnnouncementModule {}
