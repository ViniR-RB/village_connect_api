import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsNumber } from 'class-validator';

export class GetFinanceSummaryDto {
  @ApiProperty({
    description: 'Initial date for the summary period',
    example: '2024-01-01T00:00:00.000Z',
    type: Date,
  })
  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  initialDate: Date;

  @ApiProperty({
    description: 'Finish date for the summary period',
    example: '2024-01-31T23:59:59.999Z',
    type: Date,
  })
  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  finishDate: Date;
}

export class FinanceSummaryResponseDto {
  @ApiProperty({
    description: 'Total income amount in the period',
    example: 15000.5,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  totalIncome: number;

  @ApiProperty({
    description: 'Total expense amount in the period',
    example: 8750.25,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  totalExpense: number;

  @ApiProperty({
    description: 'Count of income transactions',
    example: 25,
  })
  @IsNumber()
  incomeCount: number;

  @ApiProperty({
    description: 'Count of expense transactions',
    example: 18,
  })
  @IsNumber()
  expenseCount: number;

  @ApiProperty({
    description: 'Balance (total income - total expense)',
    example: 6250.25,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  balance: number;

  @ApiProperty({
    description: 'Total number of transactions',
    example: 43,
  })
  @IsNumber()
  totalTransactions: number;

  @ApiProperty({
    description: 'Start date of the period',
    example: '2024-01-01T00:00:00.000Z',
  })
  @IsDate()
  @Type(() => Date)
  periodStart: Date;

  @ApiProperty({
    description: 'End date of the period',
    example: '2024-01-31T23:59:59.999Z',
  })
  @IsDate()
  @Type(() => Date)
  periodEnd: Date;
}
