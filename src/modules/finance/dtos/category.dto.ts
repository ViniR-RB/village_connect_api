import TransactionType from '@/modules/finance/domain/entities/transaction_type';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
  Length,
} from 'class-validator';

export class CategoryDto {
  @IsString()
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'Name of the category',
    example: 'Food & Dining',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  name: string;

  @ApiProperty({
    description: 'Type of transaction this category applies to',
    example: TransactionType.EXPENSE,
    enum: TransactionType,
  })
  @IsEnum(TransactionType)
  @IsNotEmpty()
  transactionType: TransactionType;

  @ApiProperty({
    description: 'Description of the category',
    example:
      'Category for food purchases, restaurant meals, and dining expenses',
    required: true,
    maxLength: 500,
  })
  @IsString()
  @Length(0, 500)
  description: string;

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}
