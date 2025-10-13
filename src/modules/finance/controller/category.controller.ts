import { Roles } from '@/core/decorators/role.decorator';
import AuthGuard from '@/core/guard/auth.guard';
import ICreateCategoryUseCase from '@/modules/finance/domain/usecase/i_create_category_use_case';
import { CreateCategoryDto } from '@/modules/finance/dtos/create_category.dto';
import { CREATE_CATEGORY_SERVICE } from '@/modules/finance/symbols';
import UserRoles from '@/modules/users/domain/entities/user_roles';
import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Categories')
@ApiBearerAuth()
@Controller('api/categories')
@UseGuards(AuthGuard)
export default class CategoryController {
  constructor(
    @Inject(CREATE_CATEGORY_SERVICE)
    private readonly createCategoryService: ICreateCategoryUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new category',
    description: 'Creates a new financial transaction category',
  })
  @ApiBody({
    type: CreateCategoryDto,
    description: 'Category creation data',
  })
  @ApiResponse({
    status: 201,
    description: 'Category created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        transactionType: { type: 'string', enum: ['INCOME', 'EXPENSE'] },
        description: { type: 'string' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @UseGuards(AuthGuard)
  @Roles(UserRoles.ADMIN, UserRoles.MANAGER)
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    const result = await this.createCategoryService.execute({
      name: createCategoryDto.name,
      transactionType: createCategoryDto.transactionType,
      description: createCategoryDto.description,
    });

    if (result.isLeft()) {
      throw new HttpException(result.value.message, HttpStatus.BAD_REQUEST);
    }

    const response = result.value;
    return response.fromResponse();
  }
}
