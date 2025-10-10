import { Attachment } from '@/core/value_objects/attachments';
import AnnouncementStatus from '@/modules/announcement/domain/entities/announcement_status';
import AnnoucementDomainException from '@/modules/announcement/exceptions/annoucement_domain.exception';

interface AnnouncementEntityProps {
  id: string;
  title: string;
  message: string;
  authorId: number;
  status: AnnouncementStatus;
  publicationDate: Date | null;
  attachments: Attachment[];
  createdAt: Date;
  updatedAt: Date;
}

export default class AnnouncementEntity {
  private constructor(private readonly props: AnnouncementEntityProps) {
    this.props = {
      id: props.id,
      title: props.title,
      message: props.message,
      authorId: props.authorId,
      status: props.status,
      publicationDate: props.publicationDate,
      attachments: props.attachments,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  get id() {
    return this.props.id;
  }

  get title() {
    return this.props.title;
  }
  get message() {
    return this.props.message;
  }
  get authorId() {
    return this.props.authorId;
  }
  get status() {
    return this.props.status;
  }
  get publicationDate() {
    return this.props.publicationDate;
  }
  get attachments() {
    return this.props.attachments;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }

  static create(
    props: Omit<AnnouncementEntityProps, 'id' | 'createdAt' | 'updatedAt'>,
    id?: string,
  ) {
    this.validate(props);
    const newData: AnnouncementEntityProps = {
      ...props,
      id: id ? id : crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return new AnnouncementEntity(newData);
  }

  static fromData(props: AnnouncementEntityProps) {
    return new AnnouncementEntity(props);
  }

  static validate(
    props: Omit<AnnouncementEntityProps, 'id' | 'createdAt' | 'updatedAt'>,
  ): void {
    const errors: string[] = [];

    // Validate title
    if (!props.title || typeof props.title !== 'string') {
      errors.push('Title is required and must be a string');
    } else if (props.title.trim().length < 3) {
      errors.push('Title must be at least 3 characters long');
    } else if (props.title.length > 255) {
      errors.push('Title must not exceed 255 characters');
    }

    // Validate message
    if (!props.message || typeof props.message !== 'string') {
      errors.push('Message is required and must be a string');
    } else if (props.message.trim().length < 10) {
      errors.push('Message must be at least 10 characters long');
    } else if (props.message.length > 5000) {
      errors.push('Message must not exceed 5000 characters');
    }

    // Validate authorId
    if (!props.authorId || typeof props.authorId !== 'number') {
      errors.push('Author ID is required and must be a number');
    }

    if (!props.status) {
      errors.push('Status is required');
    }

    if (!props.publicationDate || !(props.publicationDate instanceof Date)) {
      errors.push('Publication date is required and must be a valid Date');
    } else if (isNaN(props.publicationDate.getTime())) {
      errors.push('Publication date must be a valid Date');
    }

    if (!Array.isArray(props.attachments)) {
      errors.push('Attachments must be an array');
    } else if (props.attachments.length > 10) {
      errors.push('Cannot have more than 10 attachments');
    }

    if (errors.length > 0) {
      throw new AnnoucementDomainException(
        `Validation failed: ${errors.join(', ')}`,
        400,
      );
    }
  }

  static createValidated(
    props: Omit<AnnouncementEntityProps, 'id' | 'createdAt' | 'updatedAt'>,
  ): AnnouncementEntity {
    this.validate(props);
    return this.create(props);
  }
}
