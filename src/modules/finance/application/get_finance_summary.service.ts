import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ITransactionRepository from '@/modules/finance/adapters/i_transaction.repository';
import FinanceSummaryEntity from '@/modules/finance/domain/entities/finance_summary.entity';
import IGetFinanceSummaryUseCase, {
  GetFinanceSummaryParam,
  GetFinanceSummaryResponse,
} from '@/modules/finance/domain/usecase/i_get_finance_summary_use_case';

export default class GetFinanceSummaryService
  implements IGetFinanceSummaryUseCase
{
  constructor(private readonly transactionRepository: ITransactionRepository) {}

  async execute(
    param: GetFinanceSummaryParam,
  ): AsyncResult<AppException, GetFinanceSummaryResponse> {
    try {
      // Validate dates
      if (param.initialDate >= param.finishDate) {
        return left(
          new ServiceException('Initial date must be before finish date'),
        );
      }

      // Get transactions in the date range
      const transactionsResult =
        await this.transactionRepository.findByDateRange(
          param.initialDate,
          param.finishDate,
        );

      if (transactionsResult.isLeft()) {
        return left(transactionsResult.value);
      }

      const transactions = transactionsResult.value;

      // Calculate summary using domain entity
      const financeSummary = FinanceSummaryEntity.calculateFromTransactions(
        transactions,
        param.initialDate,
        param.finishDate,
      );

      return right(new GetFinanceSummaryResponse(financeSummary));
    } catch (error) {
      return left(new AppException(ErrorMessages.UNEXPECTED_ERROR, 500, error));
    }
  }
}
