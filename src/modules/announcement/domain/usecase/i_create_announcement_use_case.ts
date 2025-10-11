import BaseFileInterface from '@/core/interface/base_file_interface';
import UseCase from '@/core/interface/use_case';
import { Attachment } from '@/core/value_objects/attachments';
import AnnouncementEntity from '@/modules/announcement/domain/entities/announcement.entity';
import AnnouncementStatus from '@/modules/announcement/domain/entities/announcement_status';

export default interface ICreateAnnouncementUseCase
  extends UseCase<CreateAnnouncementParam, CreateAnnouncementResponse> {}

export interface CreateAnnouncementParam {
  title: string;
  message: string;
  authorId: number;
  status: AnnouncementStatus;
  publicationDate: Date;
  attachments: BaseFileInterface[];
}

export class CreateAnnouncementResponse {
  constructor(public readonly announcementEntity: AnnouncementEntity) {}

  fromResponse() {
    return {
      id: this.announcementEntity.id,
      title: this.announcementEntity.title,
      message: this.announcementEntity.message,
      authorId: this.announcementEntity.authorId,
      status: this.announcementEntity.status,
      publicationDate: this.announcementEntity.publicationDate,
      attachments: this.announcementEntity.attachments,
      createdAt: this.announcementEntity.createdAt,
      updatedAt: this.announcementEntity.updatedAt,
    };
  }
}
