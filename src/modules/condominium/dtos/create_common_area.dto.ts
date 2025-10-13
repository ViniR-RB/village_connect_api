import { Type } from 'class-transformer';
import {
  IsNumber,
  IsString,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { AvailabilityDto } from './availability.dto';

export default class CreateCommonAreaDto {
  @IsString()
  @MinLength(2, { message: 'Name must have at least 2 characters' })
  name: string;

  @IsString()
  @MinLength(10, { message: 'Description must have at least 10 characters' })
  description: string;

  @IsNumber()
  @Min(1, { message: 'Capacity must be greater than 0' })
  capacity: number;

  @IsString()
  usageRules: string;

  @IsNumber()
  @Min(1, { message: 'Minimum reservation hours must be greater than 0' })
  minReservationHours: number;

  @IsNumber()
  @Min(1, { message: 'Maximum reservation hours must be greater than 0' })
  maxReservationHours: number;

  @ValidateNested()
  @Type(() => AvailabilityDto)
  availability: AvailabilityDto;
}
