import UseCase from '@/core/interface/use_case';
import { Availability } from '@/core/value_objects/availability';
import CommonAreaEntity from '../entities/common_area.entity';

export interface CreateCommonAreaParam {
  name: string;
  description: string;
  capacity: number;
  usageRules: string;
  minReservationHours: number;
  maxReservationHours: number;
  availability: Availability;
}

export class CreateCommonAreaResponse {
  constructor(public commonArea: CommonAreaEntity) {}

  fromResponse() {
    return this.commonArea.toObject();
  }
}

export default interface ICreateCommonAreaUseCase
  extends UseCase<CreateCommonAreaParam, CreateCommonAreaResponse> {}
