import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import IAnnoucementRepository from '@/modules/announcement/adapters/i_annoucement.repository';
import AnnouncementEntity from '@/modules/announcement/domain/entities/announcement.entity';
import AnnoucementModel from '@/modules/announcement/infra/annoucement.model';
import { Repository } from 'typeorm';

export default class AnnoucementRepository implements IAnnoucementRepository {
  constructor(
    private readonly announcementModel: Repository<AnnoucementModel>,
  ) {}

  create(entity: AnnouncementEntity): AnnoucementModel {
    throw new Error('Method not implemented.');
  }
  save(
    entity: AnnouncementEntity,
  ): AsyncResult<AppException, AnnouncementEntity> {
    throw new Error('Method not implemented.');
  }
}
