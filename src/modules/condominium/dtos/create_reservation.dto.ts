import { Expose, Transform } from 'class-transformer';
import {
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';

export default class CreateReservationDto {
  @IsUUID(4, { message: 'Common area ID must be a valid UUID' })
  commonAreaId: string;

  @IsDateString(
    {},
    { message: 'Start reservation date must be a valid ISO date string' },
  )
  startReservationDate: string;

  @IsDateString(
    {},
    { message: 'End reservation date must be a valid ISO date string' },
  )
  endReservationDate: string;

  @Expose()
  @IsString()
  @IsOptional()
  @MinLength(1, { message: 'Notes must not be empty' })
  @Transform(({ value }) =>
    value === '' || value === undefined ? null : value,
  )
  notes: string | null;
}
