import UseCase from '@/core/interface/use_case';
import FinanceSummaryEntity from '@/modules/finance/domain/entities/finance_summary.entity';

export default interface IGetFinanceSummaryUseCase
  extends UseCase<GetFinanceSummaryParam, GetFinanceSummaryResponse> {}

export interface GetFinanceSummaryParam {
  initialDate: Date;
  finishDate: Date;
}

export class GetFinanceSummaryResponse {
  constructor(public readonly financeSummary: FinanceSummaryEntity) {}

  fromResponse() {
    return this.financeSummary.toObject();
  }
}
