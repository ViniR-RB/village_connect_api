import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import BaseFileInterface from '@/core/interface/base_file_interface';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import { Attachment } from '@/core/value_objects/attachments';
import IAnnouncementRepository from '@/modules/announcement/adapters/i_annoucement.repository';
import AnnouncementEntity from '@/modules/announcement/domain/entities/announcement.entity';
import ICreateAnnouncementUseCase, {
  CreateAnnouncementParam,
  CreateAnnouncementResponse,
} from '@/modules/announcement/domain/usecase/i_create_announcement_use_case';
import AnnoucementDomainException from '@/modules/announcement/exceptions/annoucement_domain.exception';
import { IUploadFileUseCase } from '@/modules/file/domain/usecase/i_upload_file_use_case';

export default class CreateAnnouncementService
  implements ICreateAnnouncementUseCase
{
  constructor(
    private readonly announcementRepository: IAnnouncementRepository,
    private readonly uploadFileService: IUploadFileUseCase,
  ) {}

  async execute(
    param: CreateAnnouncementParam,
  ): AsyncResult<AppException, CreateAnnouncementResponse> {
    try {
      // Processar arquivos de upload se existirem
      let attachments: Attachment[] = [];

      if (param.attachments && param.attachments.length > 0) {
        // Processar os arquivos BaseFileInterface e converter em Attachment
        const processedAttachments = await this.processUploadedFiles(
          param.attachments,
        );
        attachments = [...attachments, ...processedAttachments];
      }

      // Criar a entidade de anúncio
      const announcementEntity = AnnouncementEntity.create({
        title: param.title,
        message: param.message,
        authorId: param.authorId,
        status: param.status,
        publicationDate: param.publicationDate,
        attachments: attachments,
      });

      // Salvar no repositório
      const savedAnnouncement =
        await this.announcementRepository.save(announcementEntity);

      if (savedAnnouncement.isLeft()) {
        return left(new ServiceException('Error saving announcement', 500));
      }

      return right(new CreateAnnouncementResponse(savedAnnouncement.value));
    } catch (error) {
      if (error instanceof AnnoucementDomainException) {
        return left(new ServiceException(error.message, 400));
      }

      return left(
        new ServiceException('Unexpected error creating announcement', 500),
      );
    }
  }

  /**
   * Processa arquivos de upload e retorna attachments
   */
  private async processUploadedFiles(
    files: BaseFileInterface[],
  ): Promise<Attachment[]> {
    const attachments: Attachment[] = [];

    for (const file of files) {
      const randomFileName = crypto.randomUUID();

      const fileExtension = file.originalName.split('.').pop() || '';
      const fileNameWithExtension = fileExtension
        ? `${randomFileName}.${fileExtension}`
        : randomFileName;

      const uploadResult = await this.uploadFileService.execute({
        originalName: fileNameWithExtension,
        buffer: file.buffer,
        mimetype: file.mimetype,
        size: file.size,
        encoding: file.encoding,
      });

      if (uploadResult.isLeft()) {
        throw new ServiceException(
          `Error uploading file ${file.originalName}`,
          500,
        );
      }

      const fileUrl = uploadResult.value.fromResponse();
      attachments.push(new Attachment(fileNameWithExtension, fileUrl));
    }

    return attachments;
  }
}
