import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import IAnnoucementRepository from '@/modules/announcement/adapters/i_annoucement.repository';
import AnnouncementEntity from '@/modules/announcement/domain/entities/announcement.entity';
import AnnoucementRepositoryException from '@/modules/announcement/exceptions/annoucement_repository.exception';
import AnnoucementMapper from '@/modules/announcement/infra/mapper/annoucement.mapper';
import AnnoucementModel from '@/modules/announcement/infra/models/annoucement.model';
import { Repository } from 'typeorm';

export default class AnnoucementRepository implements IAnnoucementRepository {
  constructor(
    private readonly announcementModel: Repository<AnnoucementModel>,
  ) {}

  create(entity: AnnouncementEntity): AnnoucementModel {
    const announcement = this.announcementModel.create(
      AnnoucementMapper.toModel(entity),
    );
    return announcement;
  }
  async save(
    entity: AnnouncementEntity,
  ): AsyncResult<AppException, AnnouncementEntity> {
    try {
      const announcement = await this.announcementModel.save(
        this.create(entity),
      );

      return right(AnnoucementMapper.toEntity(announcement));
    } catch (e) {
      console.log(e);
      return left(
        new AnnoucementRepositoryException(
          ErrorMessages.ANNOUNCEMENT_ERROR,
          500,
          e,
        ),
      );
    }
  }
}
