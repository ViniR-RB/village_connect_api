import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import CommonAreaEntity from '../domain/entities/common_area.entity';

export default interface ICommonAreaRepository {
  save(
    commonArea: CommonAreaEntity,
  ): AsyncResult<AppException, CommonAreaEntity>;
  findById(id: string): AsyncResult<AppException, CommonAreaEntity>;
  findByName(name: string): AsyncResult<AppException, CommonAreaEntity>;
  findAll(): AsyncResult<AppException, CommonAreaEntity[]>;
  update(
    commonArea: CommonAreaEntity,
  ): AsyncResult<AppException, CommonAreaEntity>;
  delete(id: string): AsyncResult<AppException, void>;
}
