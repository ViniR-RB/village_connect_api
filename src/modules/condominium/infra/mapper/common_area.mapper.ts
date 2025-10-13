import { BaseMapper } from '@/core/models/base_mapper';
import { Availability } from '@/core/value_objects/availability';
import CommonAreaEntity from '../../domain/entities/common_area.entity';
import CommonAreaModel from '../models/common_area.model';

export default abstract class CommonAreaMapper extends BaseMapper<
  CommonAreaEntity,
  CommonAreaModel
> {
  static toEntity(model: CommonAreaModel): CommonAreaEntity {
    const availability = Availability.fromObject(model.availability);

    return CommonAreaEntity.fromData({
      id: model.id,
      name: model.name,
      description: model.description,
      capacitiy: model.capacity, // Mantendo o nome da entidade existente
      usageRules: model.usageRules || '',
      minReservationHours: model.minReservationHours,
      maxReservationHours: model.maxReservationHours,
      availability,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }

  static toModel(entity: CommonAreaEntity): Partial<CommonAreaModel> {
    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      capacity: entity.capacitiy, // Mantendo o nome da entidade existente
      usageRules: entity.usageRules,
      minReservationHours: entity.minReservationHours,
      maxReservationHours: entity.maxReservationHours,
      availability: entity.availability.toObject(),
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
