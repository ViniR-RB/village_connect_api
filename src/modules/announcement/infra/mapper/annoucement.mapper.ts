import { BaseMapper } from '@/core/models/base_mapper';
import AnnouncementEntity from '@/modules/announcement/domain/entities/announcement.entity';
import AnnoucementModel from '@/modules/announcement/infra/models/annoucement.model';

export default abstract class AnnoucementMapper extends BaseMapper<
  AnnouncementEntity,
  AnnoucementModel
> {
  static toEntity(model: AnnoucementModel): AnnouncementEntity {
    return AnnouncementEntity.fromData({
      id: model.id,
      title: model.title,
      authorId: model.authorId,
      message: model.message,
      status: model.status,
      attachments: model.attachments,
      publicationDate: model.publicationDate,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }

  static toModel(entity: AnnouncementEntity): Partial<AnnoucementModel> {
    return {
      id: entity.id,
      title: entity.title,
      authorId: entity.authorId,
      message: entity.message,
      status: entity.status,
      attachments: entity.attachments,
      publicationDate: entity.publicationDate,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
