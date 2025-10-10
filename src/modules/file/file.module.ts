import CoreModule from '@/core/core_module';
import ConfigurationService from '@/core/services/configuration.service';
import IFileRepository from '@/modules/file/adapters/i_file_repository';
import IFileStorage from '@/modules/file/adapters/i_file_storage';
import UploadFileService from '@/modules/file/application/upload_file.service';
import FileLocalRepository from '@/modules/file/infra/repositories/file_local.repository';
import FileLocalStorage from '@/modules/file/infra/storage/file_local.storage';
import {
  FILE_REPOSITORY,
  FILE_STORAGE,
  UPLOAD_FILE_SERVICE,
} from '@/modules/file/symbols';
import { Module } from '@nestjs/common';

@Module({
  imports: [CoreModule],
  providers: [
    {
      inject: [ConfigurationService],
      provide: FILE_STORAGE,
      useFactory: (configurationService: ConfigurationService) => {
        return new FileLocalStorage(configurationService);
      },
    },
    {
      inject: [FILE_REPOSITORY],
      provide: UPLOAD_FILE_SERVICE,
      useFactory: (fileRepository: IFileRepository) =>
        new UploadFileService(fileRepository),
    },
    {
      inject: [FILE_STORAGE, ConfigurationService],
      provide: FILE_REPOSITORY,
      useFactory: (
        fileStorage: IFileStorage,
        configurationService: ConfigurationService,
      ) => {
        return new FileLocalRepository(fileStorage);
      },
    },
  ],
  exports: [
    {
      inject: [ConfigurationService],
      provide: FILE_STORAGE,
      useFactory: configurationService =>
        new FileLocalStorage(configurationService),
    },
    {
      inject: [FILE_STORAGE, ConfigurationService],
      provide: FILE_REPOSITORY,
      useFactory: (fileStorage: IFileStorage) =>
        new FileLocalRepository(fileStorage),
    },
    {
      inject: [FILE_REPOSITORY],
      provide: UPLOAD_FILE_SERVICE,
      useFactory: (fileRepository: IFileRepository) =>
        new UploadFileService(fileRepository),
    },
  ],
})
export default class FileModule {
  constructor() {}
}
