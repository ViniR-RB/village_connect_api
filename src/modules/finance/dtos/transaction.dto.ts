import { Attachment } from '@/core/value_objects/attachments';
import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  ValidateNested,
} from 'class-validator';

class AttachmentDto {
  @ApiProperty({
    description: 'File name of the attachment',
    example: 'receipt.pdf',
  })
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @ApiProperty({
    description: 'URL to access the attachment',
    example:
      'https://storage.example.com/uploads/550e8400-e29b-41d4-a716-446655440000.pdf',
  })
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class TransactionDto {
  @ApiProperty({
    description: 'Unique identifier of the transaction',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsString()
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'Description of the transaction',
    example: 'Grocery shopping at SuperMarket',
    minLength: 3,
    maxLength: 500,
  })
  @IsString()
  @IsNotEmpty()
  @Length(3, 500)
  description: string;

  @ApiProperty({
    description: 'Type of transaction',
    example: TransactionType.EXPENSE,
    enum: TransactionType,
  })
  @IsEnum(TransactionType)
  type: TransactionType;

  @ApiProperty({
    description: 'Category ID that this transaction belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  categoryId: string;

  @ApiProperty({
    description: 'Payer ID (only for INCOME transactions)',
    example: 1,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  payerId: number | null;

  @Type(() => Number)
  @ApiProperty({
    description: 'Transaction amount (must be greater than 0)',
    example: 199.5,
    minimum: 0.01,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsNotEmpty()
  amount: number;

  @ApiProperty({
    description: 'File attachments related to the transaction',
    type: [AttachmentDto],
    required: false,
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttachmentDto)
  attachments: Attachment[];

  @ApiProperty({
    description: 'Creation date of the transaction',
    example: '2024-10-13T10:30:00.000Z',
  })
  @IsDate()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty({
    description: 'Last update date of the transaction',
    example: '2024-10-13T10:30:00.000Z',
  })
  @IsDate()
  @Type(() => Date)
  updatedAt: Date;
}
