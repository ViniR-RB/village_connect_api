import { Roles } from '@/core/decorators/role.decorator';
import { User } from '@/core/decorators/user_request.decorator';
import AuthGuard from '@/core/guard/auth.guard';
import ICreateReservationUseCase, {
  CreateReservationParam,
} from '@/modules/condominium/domain/usecase/i_create_reservation_use_case';
import CreateReservationDto from '@/modules/condominium/dtos/create_reservation.dto';
import UserEntity from '@/modules/users/domain/entities/user.entity';
import UserRoles from '@/modules/users/domain/entities/user_roles';
import {
  Body,
  Controller,
  HttpException,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CREATE_RESERVATION_SERVICE } from '../symbols';

@ApiTags('Reservations')
@Controller('api/reservations')
@UseGuards(AuthGuard)
export default class ReservationController {
  constructor(
    @Inject(CREATE_RESERVATION_SERVICE)
    private readonly createReservationService: ICreateReservationUseCase,
  ) {}

  @Post()
  @Roles(UserRoles.NORMAL, UserRoles.ADMIN, UserRoles.MANAGER)
  @ApiOperation({
    summary: 'Create a new reservation',
    description: 'Creates a new reservation for a common area',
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
    description: 'Conflict - time slot already reserved',
  })
  async createReservation(
    @Body() createReservationDto: CreateReservationDto,
    @User() user: UserEntity,
  ) {
    const param: CreateReservationParam = {
      commonAreaId: createReservationDto.commonAreaId,
      userId: user.id,
      startReservationDate: new Date(createReservationDto.startReservationDate),
      endReservationDate: new Date(createReservationDto.endReservationDate),
      notes: createReservationDto.notes,
    };

    const result = await this.createReservationService.execute(param);

    if (result.isLeft()) {
      const error = result.value;

      throw new HttpException(error.message, error.statusCode, {
        cause: error.cause,
      });
    }

    return result.value.fromResponse();
  }
}
