import { BaseModelIdUuidCreated } from '@/core/models/base_models';
import { Attachment } from '@/core/value_objects/attachments';
import AnnouncementStatus from '@/modules/announcement/domain/entities/announcement_status';
import UserModel from '@/modules/users/infra/models/user.model';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('announcements')
export default class AnnoucementModel extends BaseModelIdUuidCreated {
  @Column({
    type: 'varchar',
    length: 255,
  })
  title: string;

  @Column({
    type: 'text',
  })
  message: string;

  @ManyToOne(() => UserModel, user => user.id)
  @JoinColumn({ name: 'author_id' })
  author: UserModel;

  @Column({
    type: 'number',
    name: 'author_id',
  })
  authorId: number;

  @Column({
    type: 'enum',
    enum: AnnouncementStatus,
  })
  status: AnnouncementStatus;

  @Column({ type: 'timestamp', name: 'publication_date', nullable: true })
  publicationDate: Date | null;

  @Column({ type: 'jsonb', nullable: true })
  attachments: Attachment[];
}
