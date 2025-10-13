import AppException from '@/core/exceptions/app_exception';

export default class ReservationDomainException extends AppException {
  constructor(message: string) {
    super(message, 400);
  }
}
