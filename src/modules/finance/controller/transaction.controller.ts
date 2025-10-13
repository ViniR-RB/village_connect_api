import AuthGuard from '@/core/guard/auth.guard';
import BaseFileInterface from '@/core/interface/base_file_interface';
import ICreateTransactionUseCase from '@/modules/finance/domain/usecase/i_create_transaction_use_case';
import { CreateTransactionDto } from '@/modules/finance/dtos/create_transaction.dto';
import { CREATE_TRANSACTION_SERVICE } from '@/modules/finance/symbols';
import {
  Body,
  Controller,
  HttpException,
  Inject,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Transactions')
@ApiBearerAuth()
@Controller('api/transactions')
@UseGuards(AuthGuard)
export default class TransactionController {
  constructor(
    @Inject(CREATE_TRANSACTION_SERVICE)
    private readonly createTransactionService: ICreateTransactionUseCase,
  ) {}

  @Post('')
  @UseGuards(AuthGuard)
  @UseInterceptors(FilesInterceptor('attachments'))
  @ApiOperation({
    summary: 'Create a new transaction',
    description: 'Creates a new transaction with optional file attachments',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Transaction data with optional file attachments',
    schema: {
      type: 'object',
      properties: {
        description: {
          type: 'string',
          description: 'Description of the transaction',
          example: 'Grocery shopping at SuperMarket',
          minLength: 3,
          maxLength: 500,
        },
        categoryId: {
          type: 'string',
          format: 'uuid',
          description: 'Category ID that this transaction belongs to',
          example: '123e4567-e89b-12d3-a456-426614174000',
        },
        payerId: {
          type: 'number',
          description: 'Payer ID (required only for INCOME transactions)',
          example: 1,
        },
        attachments: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
          description: 'File attachments (receipts, invoices, etc.)',
        },
      },
      required: ['description', 'categoryId'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Transaction created successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: {
          type: 'string',
          example: 'Transaction created successfully',
        },
        data: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              example: '550e8400-e29b-41d4-a716-446655440000',
            },
            description: {
              type: 'string',
              example: 'Grocery shopping at SuperMarket',
            },
            type: {
              type: 'string',
              example: 'EXPENSE',
            },
            categoryId: {
              type: 'string',
              example: '123e4567-e89b-12d3-a456-426614174000',
            },
            attachments: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  fileName: {
                    type: 'string',
                    example: '550e8400-e29b-41d4-a716-446655440000.pdf',
                  },
                  url: {
                    type: 'string',
                    example: 'https://storage.example.com/uploads/550e8400...',
                  },
                },
              },
            },
            createdAt: { type: 'string', example: '2024-10-13T10:30:00.000Z' },
            updatedAt: { type: 'string', example: '2024-10-13T10:30:00.000Z' },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 404, description: 'Category not found' })
  async createTransaction(
    @Body() createTransactionDto: CreateTransactionDto,
    @UploadedFiles() attachments: Array<Express.Multer.File>,
  ) {
    const baseFileAttachments: BaseFileInterface[] = attachments.map(file => ({
      originalName: file.originalname,
      buffer: file.buffer,
      mimetype: file.mimetype,
      size: file.size,
      encoding: file.encoding,
    }));

    const result = await this.createTransactionService.execute({
      description: createTransactionDto.description,
      categoryId: createTransactionDto.categoryId,
      payerId: createTransactionDto.payerId,
      attachments: baseFileAttachments,
    });

    if (result.isLeft()) {
      throw new HttpException(result.value.message, result.value.statusCode, {
        cause: result.value.cause,
      });
    }

    return result.value.fromResponse();
  }
}
