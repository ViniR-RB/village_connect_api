import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import ServiceException from '@/core/exceptions/service.exception';
import BaseFileInterface from '@/core/interface/base_file_interface';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import { Attachment } from '@/core/value_objects/attachments';
import { IUploadFileUseCase } from '@/modules/file/domain/usecase/i_upload_file_use_case';
import ICategoryRepository from '@/modules/finance/adapters/i_category.repository';
import ITransactionRepository from '@/modules/finance/adapters/i_transaction.repository';
import TransactionEntity from '@/modules/finance/domain/entities/transaction.entity';
import ICreateTransactionUseCase, {
  CreateTransactionParam,
  CreateTransactionResponse,
} from '@/modules/finance/domain/usecase/i_create_transaction_use_case';

export default class CreateTransactionService
  implements ICreateTransactionUseCase
{
  constructor(
    private readonly transactionRepository: ITransactionRepository,
    private readonly categoryRepository: ICategoryRepository,
    private readonly uploadFileService: IUploadFileUseCase,
  ) {}

  async execute(
    param: CreateTransactionParam,
  ): AsyncResult<AppException, CreateTransactionResponse> {
    try {
      const categoryResult = await this.categoryRepository.findOne({
        categoryId: param.categoryId,
      });

      if (categoryResult.isLeft()) {
        return left(categoryResult.value);
      }

      const category = categoryResult.value;

      let attachments: Attachment[] = [];

      if (param.attachments && param.attachments.length > 0) {
        const processedAttachments = await this.processUploadedFiles(
          param.attachments,
        );
        attachments = [...attachments, ...processedAttachments];
      }

      // Criar a entidade de transação
      const transactionEntity = TransactionEntity.create(
        {
          description: param.description,
          payerId: param.payerId,
          attachments: attachments,
          amount: param.amount,
        },
        category.id,
        category.transactionType,
      );

      // Salvar no repositório
      const savedTransaction =
        await this.transactionRepository.save(transactionEntity);

      if (savedTransaction.isLeft()) {
        return left(savedTransaction.value);
      }

      return right(new CreateTransactionResponse(savedTransaction.value));
    } catch (error) {
      if (error instanceof AppException) {
        return left(error);
      }
      return left(new AppException(ErrorMessages.UNEXPECTED_ERROR, 500, error));
    }
  }

  /**
   * Processa arquivos de upload e retorna attachments
   */
  private async processUploadedFiles(
    files: BaseFileInterface[],
  ): Promise<Attachment[]> {
    const attachments: Attachment[] = [];

    for (const file of files) {
      const randomFileName = crypto.randomUUID();

      const fileExtension = file.originalName.split('.').pop() || '';
      const fileNameWithExtension = fileExtension
        ? `${randomFileName}.${fileExtension}`
        : randomFileName;

      const uploadResult = await this.uploadFileService.execute({
        originalName: fileNameWithExtension,
        buffer: file.buffer,
        mimetype: file.mimetype,
        size: file.size,
        encoding: file.encoding,
      });

      if (uploadResult.isLeft()) {
        throw new ServiceException(
          `Error uploading file ${file.originalName}`,
          500,
        );
      }

      const fileUrl = uploadResult.value.fromResponse();
      attachments.push(new Attachment(fileNameWithExtension, fileUrl));
    }

    return attachments;
  }
}
