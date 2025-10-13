import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityNotFoundError, Repository } from 'typeorm';
import ICommonAreaRepository from '../../adapters/i_common_area_repository';
import CommonAreaEntity from '../../domain/entities/common_area.entity';
import CommonAreaMapper from '../mapper/common_area.mapper';
import CommonAreaModel from '../models/common_area.model';

export default class CommonAreaRepository implements ICommonAreaRepository {
  constructor(
    @InjectRepository(CommonAreaModel)
    private commonAreaRepository: Repository<CommonAreaModel>,
  ) {}

  async save(
    commonArea: CommonAreaEntity,
  ): AsyncResult<AppException, CommonAreaEntity> {
    try {
      const commonAreaModel = CommonAreaMapper.toModel(commonArea);
      const savedModel = await this.commonAreaRepository.save(commonAreaModel);
      return right(CommonAreaMapper.toEntity(savedModel));
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to save common area: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findById(id: string): AsyncResult<AppException, CommonAreaEntity> {
    try {
      const commonAreaModel = await this.commonAreaRepository.findOneOrFail({
        where: { id },
      });
      return right(CommonAreaMapper.toEntity(commonAreaModel));
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        return left(
          new ServiceException(`Common area with id "${id}" not found`),
        );
      }
      return left(
        new ServiceException(
          `Failed to find common area: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findByName(name: string): AsyncResult<AppException, CommonAreaEntity> {
    try {
      const commonAreaModel = await this.commonAreaRepository.findOneOrFail({
        where: { name },
      });
      return right(CommonAreaMapper.toEntity(commonAreaModel));
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        return left(
          new ServiceException(`Common area with name "${name}" not found`),
        );
      }
      return left(
        new ServiceException(
          `Failed to find common area: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async findAll(): AsyncResult<AppException, CommonAreaEntity[]> {
    try {
      const commonAreaModels = await this.commonAreaRepository.find();
      const commonAreas = commonAreaModels.map(CommonAreaMapper.toEntity);
      return right(commonAreas);
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to find common areas: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async update(
    commonArea: CommonAreaEntity,
  ): AsyncResult<AppException, CommonAreaEntity> {
    try {
      const commonAreaModel = CommonAreaMapper.toModel(commonArea);
      await this.commonAreaRepository.update(commonArea.id, commonAreaModel);

      const updatedModel = await this.commonAreaRepository.findOneOrFail({
        where: { id: commonArea.id },
      });

      return right(CommonAreaMapper.toEntity(updatedModel));
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to update common area: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }

  async delete(id: string): AsyncResult<AppException, void> {
    try {
      await this.commonAreaRepository.delete(id);
      return right(undefined);
    } catch (error) {
      return left(
        new ServiceException(
          `Failed to delete common area: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ),
      );
    }
  }
}
