import { ApiProperty, OmitType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';
import { TransactionDto } from './transaction.dto';

export class CreateTransactionDto extends OmitType(TransactionDto, [
  'id',
  'type',
  'createdAt',
  'updatedAt',
  'attachments',
] as const) {
  @ApiProperty({
    description: 'Payer ID (required only for INCOME transactions)',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') {
      return null;
    }
    const numValue = Number(value);
    return isNaN(numValue) ? null : numValue;
  })
  payerId: number | null;
}
