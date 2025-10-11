import { User } from '@/core/decorators/user_request.decorator';
import AuthGuard from '@/core/guard/auth.guard';
import BaseFileInterface from '@/core/interface/base_file_interface';
import ICreateAnnouncementUseCase from '@/modules/announcement/domain/usecase/i_create_announcement_use_case';
import { CreateAnnouncementDto } from '@/modules/announcement/dtos/create_announcement.dto';
import { CREATE_ANNOUNCEMENT_SERVICE } from '@/modules/announcement/symbols';
import UserEntity from '@/modules/users/domain/entities/user.entity';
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

@ApiTags('Announcements')
@ApiBearerAuth()
@Controller('api/announcements')
@UseGuards(AuthGuard)
export default class AnnouncementController {
  constructor(
    @Inject(CREATE_ANNOUNCEMENT_SERVICE)
    private readonly createAnnouncementService: ICreateAnnouncementUseCase,
  ) {}

  @Post('')
  @UseGuards(AuthGuard)
  @UseInterceptors(FilesInterceptor('attachments'))
  @ApiOperation({
    summary: 'Create a new announcement',
    description: 'Creates a new announcement with optional file attachments',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Announcement data with optional file attachments',
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Title of the announcement',
          example: 'Manutenção do elevador',
          minLength: 3,
          maxLength: 255,
        },
        message: {
          type: 'string',
          description: 'Content/message of the announcement',
          example:
            'Informamos que haverá manutenção preventiva no elevador do bloco A no dia 15/10/2024 das 08h às 17h.',
          minLength: 10,
          maxLength: 5000,
        },
        status: {
          type: 'string',
          description: 'Status of the announcement',
          enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
          example: 'PUBLISHED',
        },
        publicationDate: {
          type: 'string',
          format: 'date-time',
          description: 'Publication date and time (ISO string)',
          example: '2024-10-15T08:00:00.000Z',
        },
        attachments: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
          description: 'File attachments (images, PDFs, etc.)',
        },
      },
      required: ['title', 'message', 'status', 'publicationDate'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Announcement created successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: {
          type: 'string',
          example: 'Announcement created successfully',
        },
        data: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              example: '123e4567-e89b-12d3-a456-426614174000',
            },
            title: { type: 'string', example: 'Manutenção do elevador' },
            message: {
              type: 'string',
              example: 'Informamos que haverá manutenção...',
            },
            authorId: { type: 'number', example: 1 },
            status: { type: 'string', example: 'PUBLISHED' },
            publicationDate: {
              type: 'string',
              example: '2024-10-10T10:00:00.000Z',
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
            createdAt: { type: 'string', example: '2024-10-10T10:00:00.000Z' },
            updatedAt: { type: 'string', example: '2024-10-10T10:00:00.000Z' },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  async createAnnouncement(
    @Body() createAnnouncementDto: CreateAnnouncementDto,
    @UploadedFiles() attachments: Array<Express.Multer.File>,
    @User() user: UserEntity,
  ) {
    // Converter arquivos do Express para BaseFileInterface
    const baseFileAttachments: BaseFileInterface[] = attachments.map(file => ({
      originalName: file.originalname,
      buffer: file.buffer,
      mimetype: file.mimetype,
      size: file.size,
      encoding: file.encoding,
    }));

    const result = await this.createAnnouncementService.execute({
      title: createAnnouncementDto.title,
      message: createAnnouncementDto.message,
      status: createAnnouncementDto.status,
      publicationDate: createAnnouncementDto.publicationDate,
      authorId: user.id,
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
