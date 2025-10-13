import { Roles } from '@/core/decorators/role.decorator';
import AuthGuard from '@/core/guard/auth.guard';
import { Availability } from '@/core/value_objects/availability';
import ICreateCommonAreaUseCase from '@/modules/condominium/domain/usecase/i_create_common_area_use_case';
import CreateCommonAreaDto from '@/modules/condominium/dtos/create_common_area.dto';
import { CREATE_COMMON_AREA_SERVICE } from '@/modules/condominium/symbols';
import UserRoles from '@/modules/users/domain/entities/user_roles';
import {
  Body,
  Controller,
  HttpException,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Common Areas')
@Controller('api/common-areas')
@UseGuards(AuthGuard)
@ApiBearerAuth()
export default class CommonAreaController {
  constructor(
    @Inject(CREATE_COMMON_AREA_SERVICE)
    private readonly createCommonAreaService: ICreateCommonAreaUseCase,
  ) {}

  @Post()
  @Roles(UserRoles.ADMIN, UserRoles.MANAGER)
  @ApiOperation({
    summary: 'Create a new common area',
    description:
      'Creates a new common area with specified details and availability schedule',
  })
  @ApiResponse({
    status: 201,
    description: 'Common area created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - validation errors or business rule violations',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing token',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - common area name already exists',
  })
  async createCommonArea(@Body() createCommonAreaDto: CreateCommonAreaDto) {
    const availability = Availability.fromObject(
      createCommonAreaDto.availability,
    );

    const result = await this.createCommonAreaService.execute({
      name: createCommonAreaDto.name,
      description: createCommonAreaDto.description,
      capacity: createCommonAreaDto.capacity,
      usageRules: createCommonAreaDto.usageRules,
      minReservationHours: createCommonAreaDto.minReservationHours,
      maxReservationHours: createCommonAreaDto.maxReservationHours,
      availability,
    });

    if (result.isLeft()) {
      const error = result.value;

      throw new HttpException(error.message, error.statusCode, {
        cause: error.cause,
      });
    }

    return result.value.fromResponse();
  }
}
