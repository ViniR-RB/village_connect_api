import { IsArray, IsOptional, IsString, Matches } from 'class-validator';

class TimeSlot {
  @IsString()
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  slot: string;
}

export class AvailabilityDto {
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  monday?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  tuesday?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  wednesday?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  thursday?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  friday?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  saturday?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]-([01]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    each: true,
    message:
      'Each time slot must be in format HH:MM-HH:MM (e.g., "08:00-18:00")',
  })
  sunday?: string[];
}
