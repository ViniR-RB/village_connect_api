import BaseRepository from '@/core/interface/base_repository';
import AnnouncementEntity from '@/modules/announcement/domain/entities/announcement.entity';
import AnnoucementModel from '@/modules/announcement/infra/models/annoucement.model';

export default interface IAnnoucementRepository
  extends BaseRepository<AnnouncementEntity, AnnoucementModel> {}
