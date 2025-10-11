import AnnouncementStatus from '@/modules/announcement/domain/entities/announcement_status';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateAnnouncementDto {
  @ApiProperty({
    description: 'Title of the announcement',
    example: 'Manutenção do elevador',
    minLength: 3,
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty()
  @Length(3, 255)
  title: string;

  @ApiProperty({
    description: 'Content/message of the announcement',
    example:
      'Informamos que haverá manutenção preventiva no elevador do bloco A no dia 15/10/2024 das 08h às 17h. Pedimos a compreensão de todos os moradores.',
    minLength: 10,
    maxLength: 5000,
  })
  @IsString()
  @IsNotEmpty()
  @Length(10, 5000)
  message: string;

  @ApiProperty({
    description: 'ID of the author (will be overridden by logged user)',
    example: 1,
    required: false,
  })
  @Type(() => Number)
  authorId: number;

  @ApiProperty({
    description: 'Status of the announcement',
    enum: AnnouncementStatus,
    example: AnnouncementStatus.PUBLISHED,
  })
  @IsEnum(AnnouncementStatus)
  @Type(() => String)
  status: AnnouncementStatus;

  @ApiProperty({
    description: 'Publication date and time (ISO string)',
    example: '2024-10-15T08:00:00.000Z',
    type: 'string',
    format: 'date-time',
  })
  @Type(() => Date)
  @IsDate()
  publicationDate: Date;
}
