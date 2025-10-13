import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ICommonAreaRepository from '@/modules/condominium/adapters/i_common_area_repository';
import ICreateCommonAreaUseCase, {
  CreateCommonAreaParam,
  CreateCommonAreaResponse,
} from '@/modules/condominium/domain/usecase/i_create_common_area_use_case';
import { COMMON_AREA_REPOSITORY } from '@/modules/condominium/symbols';
import { Inject, Injectable } from '@nestjs/common';
import CommonAreaEntity from '../domain/entities/common_area.entity';

@Injectable()
export default class CreateCommonAreaService
  implements ICreateCommonAreaUseCase
{
  constructor(
    @Inject(COMMON_AREA_REPOSITORY)
    private readonly commonAreaRepository: ICommonAreaRepository,
  ) {}

  async execute(
    param: CreateCommonAreaParam,
  ): AsyncResult<AppException, CreateCommonAreaResponse> {
    try {
      // Verificar se já existe uma área comum com o mesmo nome
      const existingCommonArea = await this.commonAreaRepository.findByName(
        param.name,
      );

      if (existingCommonArea.isRight()) {
        return left(
          new ServiceException(
            `Common area with name ${param.name} already exists`,
          ),
        );
      }

      // Criar nova área comum
      const commonArea = CommonAreaEntity.create({
        name: param.name,
        description: param.description,
        capacitiy: param.capacity,
        usageRules: param.usageRules,
        minReservationHours: param.minReservationHours,
        maxReservationHours: param.maxReservationHours,
        availability: param.availability,
      });

      // Salvar no repositório
      const savedCommonArea = await this.commonAreaRepository.save(commonArea);

      if (savedCommonArea.isLeft()) {
        return left(savedCommonArea.value);
      }

      return right(new CreateCommonAreaResponse(savedCommonArea.value));
    } catch (error) {
      if (error instanceof AppException) {
        return left(error);
      }

      return left(new ServiceException(ErrorMessages.UNEXPECTED_ERROR));
    }
  }
}
