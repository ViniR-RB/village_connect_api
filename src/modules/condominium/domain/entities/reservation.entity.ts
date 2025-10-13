import { Availability, DayOfWeek } from '@/core/value_objects/availability';
import ReservationStatus from '@/modules/condominium/domain/entities/reservation_status';
import ReservationDomainException from '@/modules/condominium/exceptions/reservation_domain.exception';

export interface ReservationEntityProps {
  id: string;
  commonAreaId: string;
  userId: number | null;
  startReservationDate: Date;
  endReservationDate: Date;
  status: ReservationStatus;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export default class ReservationEntity {
  private constructor(private readonly props: ReservationEntityProps) {
    this.props = {
      id: props.id,
      commonAreaId: props.commonAreaId,
      userId: props.userId,
      startReservationDate: props.startReservationDate,
      endReservationDate: props.endReservationDate,
      status: props.status,
      notes: props.notes,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static create(
    props: Omit<ReservationEntityProps, 'id' | 'createdAt' | 'updatedAt'> & {
      commonAreaAvailability: Availability;
      minReservationHours: number;
      maxReservationHours: number;
    },
    id?: string,
  ): ReservationEntity {
    // Validações básicas
    if (!props.commonAreaId || props.commonAreaId.trim().length === 0) {
      throw new ReservationDomainException('Common area ID is required');
    }

    if (!props.userId) {
      throw new ReservationDomainException('User ID is required');
    }

    if (!props.startReservationDate) {
      throw new ReservationDomainException(
        'Start reservation date is required',
      );
    }

    if (!props.endReservationDate) {
      throw new ReservationDomainException('End reservation date is required');
    }

    // Validar se a data de início não é no passado
    const now = new Date();
    if (props.startReservationDate < now) {
      throw new ReservationDomainException(
        'Start reservation date cannot be in the past',
      );
    }

    // Validar se a data de fim é após a data de início
    if (props.endReservationDate <= props.startReservationDate) {
      throw new ReservationDomainException(
        'End reservation date must be after start date',
      );
    }

    // Calcular duração da reserva em horas
    const durationMs =
      props.endReservationDate.getTime() - props.startReservationDate.getTime();
    const durationHours = Math.ceil(durationMs / (1000 * 60 * 60));

    // Validar duração mínima e máxima
    if (durationHours < props.minReservationHours) {
      throw new ReservationDomainException(
        `Reservation duration must be at least ${props.minReservationHours} hours`,
      );
    }

    if (durationHours > props.maxReservationHours) {
      throw new ReservationDomainException(
        `Reservation duration cannot exceed ${props.maxReservationHours} hours`,
      );
    }

    // Validar se o horário está dentro da disponibilidade da área comum
    this.validateReservationAgainstAvailability(
      props.startReservationDate,
      props.endReservationDate,
      props.commonAreaAvailability,
    );

    return new ReservationEntity({
      id: id ?? crypto.randomUUID().toString(),
      commonAreaId: props.commonAreaId.trim(),
      userId: props.userId,
      startReservationDate: props.startReservationDate,
      endReservationDate: props.endReservationDate,
      status: props.status || ReservationStatus.PENDING,
      notes: props.notes?.trim() || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromData(props: ReservationEntityProps): ReservationEntity {
    return new ReservationEntity(props);
  }

  /**
   * Valida se o horário da reserva está dentro da disponibilidade da área comum
   */
  private static validateReservationAgainstAvailability(
    startDate: Date,
    endDate: Date,
    availability: Availability,
  ): void {
    const startDay = this.getDayOfWeek(startDate);
    const endDay = this.getDayOfWeek(endDate);

    // Se a reserva cruza dias, validar ambos os dias
    if (startDay !== endDay) {
      throw new ReservationDomainException(
        'Reservations cannot span multiple days',
      );
    }

    // Verificar se o dia da semana está disponível
    const daySchedule = availability.getScheduleForDay(startDay);
    if (!daySchedule || daySchedule.length === 0) {
      throw new ReservationDomainException(
        `Common area is not available on ${startDay}`,
      );
    }

    // Converter datas para horários (HH:MM)
    const startTime = this.formatTimeFromDate(startDate);
    const endTime = this.formatTimeFromDate(endDate);

    // Verificar se o horário está dentro de algum período disponível
    const isTimeSlotAvailable = daySchedule.some(timeRange => {
      const [availableStart, availableEnd] = timeRange.split('-');
      return this.isTimeInRange(
        startTime,
        endTime,
        availableStart,
        availableEnd,
      );
    });

    if (!isTimeSlotAvailable) {
      throw new ReservationDomainException(
        `Requested time slot (${startTime}-${endTime}) is not available for ${startDay}`,
      );
    }
  }

  /**
   * Obtém o dia da semana (formato usado pela Availability)
   */
  private static getDayOfWeek(date: Date): DayOfWeek {
    const days: DayOfWeek[] = [
      DayOfWeek.SUNDAY,
      DayOfWeek.MONDAY,
      DayOfWeek.TUESDAY,
      DayOfWeek.WEDNESDAY,
      DayOfWeek.THURSDAY,
      DayOfWeek.FRIDAY,
      DayOfWeek.SATURDAY,
    ];
    return days[date.getDay()];
  }

  /**
   * Formata uma data para string de horário (HH:MM)
   */
  private static formatTimeFromDate(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  /**
   * Verifica se um período de tempo está dentro de um range disponível
   */
  private static isTimeInRange(
    startTime: string,
    endTime: string,
    availableStart: string,
    availableEnd: string,
  ): boolean {
    const timeToMinutes = (time: string): number => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes;
    };

    const startMinutes = timeToMinutes(startTime);
    const endMinutes = timeToMinutes(endTime);
    const availableStartMinutes = timeToMinutes(availableStart);
    const availableEndMinutes = timeToMinutes(availableEnd);

    return (
      startMinutes >= availableStartMinutes && endMinutes <= availableEndMinutes
    );
  }

  // Métodos para alterar status da reserva
  confirm(): void {
    if (this.props.status !== ReservationStatus.PENDING) {
      throw new ReservationDomainException(
        'Only pending reservations can be confirmed',
      );
    }
    this.props.status = ReservationStatus.CONFIRMED;
    this.props.updatedAt = new Date();
  }

  cancel(): void {
    if (this.props.status === ReservationStatus.COMPLETED) {
      throw new ReservationDomainException(
        'Completed reservations cannot be cancelled',
      );
    }
    if (this.props.status === ReservationStatus.CANCELLED) {
      throw new ReservationDomainException('Reservation is already cancelled');
    }
    this.props.status = ReservationStatus.CANCELLED;
    this.props.updatedAt = new Date();
  }

  complete(): void {
    if (this.props.status !== ReservationStatus.CONFIRMED) {
      throw new ReservationDomainException(
        'Only confirmed reservations can be completed',
      );
    }
    this.props.status = ReservationStatus.COMPLETED;
    this.props.updatedAt = new Date();
  }

  // Getters
  get id(): string {
    return this.props.id;
  }

  get commonAreaId(): string {
    return this.props.commonAreaId;
  }

  get userId() {
    return this.props.userId;
  }

  get startReservationDate(): Date {
    return this.props.startReservationDate;
  }

  get endReservationDate(): Date {
    return this.props.endReservationDate;
  }

  get status(): ReservationStatus {
    return this.props.status;
  }

  get notes() {
    return this.props.notes;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  get durationHours(): number {
    const durationMs =
      this.endReservationDate.getTime() - this.startReservationDate.getTime();
    return Math.ceil(durationMs / (1000 * 60 * 60));
  }

  toObject() {
    return {
      id: this.id,
      commonAreaId: this.commonAreaId,
      userId: this.userId,
      startReservationDate: this.startReservationDate,
      endReservationDate: this.endReservationDate,
      status: this.status,
      notes: this.notes,
      durationHours: this.durationHours,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
