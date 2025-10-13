import { Availability } from '@/core/value_objects/availability';
import CommonAreaDomainException from '@/modules/condominium/exceptions/common_area_domain.exception';

export interface CommonAreaEntityProps {
  id: string;
  name: string;
  description: string;
  capacitiy: number;
  usageRules: string;
  minReservationHours: number;
  maxReservationHours: number;
  availability: Availability;
  createdAt: Date;
  updatedAt: Date;
}
export default class CommonAreaEntity {
  private constructor(private readonly props: CommonAreaEntityProps) {
    this.props = {
      id: props.id,
      name: props.name,
      description: props.description,
      capacitiy: props.capacitiy,
      usageRules: props.usageRules,
      minReservationHours: props.minReservationHours,
      maxReservationHours: props.maxReservationHours,
      availability: props.availability,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static create(
    props: Omit<CommonAreaEntityProps, 'id' | 'createdAt' | 'updatedAt'>,
    id?: string,
  ): CommonAreaEntity {
    if (!props.name || props.name.trim().length < 2) {
      throw new CommonAreaDomainException(
        'Name must have at least 2 characters',
      );
    }

    if (!props.description || props.description.trim().length < 10) {
      throw new CommonAreaDomainException(
        'Description must have at least 10 characters',
      );
    }

    if (props.capacitiy <= 0) {
      throw new CommonAreaDomainException('Capacity must be greater than 0');
    }

    if (props.minReservationHours <= 0) {
      throw new CommonAreaDomainException(
        'Minimum reservation hours must be greater than 0',
      );
    }

    if (props.maxReservationHours <= 0) {
      throw new CommonAreaDomainException(
        'Maximum reservation hours must be greater than 0',
      );
    }

    if (props.minReservationHours > props.maxReservationHours) {
      throw new CommonAreaDomainException(
        'Minimum reservation hours cannot be greater than maximum',
      );
    }

    if (!props.availability.hasAnyAvailability()) {
      throw new CommonAreaDomainException(
        'Common area must have at least one available time slot',
      );
    }

    const maxAvailableHours = this.calculateMaxAvailableHours(
      props.availability,
    );
    if (props.maxReservationHours > maxAvailableHours) {
      throw new CommonAreaDomainException(
        `Maximum reservation hours (${props.maxReservationHours}) cannot exceed the longest available continuous period (${maxAvailableHours} hours)`,
      );
    }

    return new CommonAreaEntity({
      id: id ?? crypto.randomUUID().toString(),
      name: props.name.trim(),
      description: props.description.trim(),
      capacitiy: props.capacitiy,
      usageRules: props.usageRules || '',
      minReservationHours: props.minReservationHours,
      maxReservationHours: props.maxReservationHours,
      availability: props.availability,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromData(props: CommonAreaEntityProps): CommonAreaEntity {
    return new CommonAreaEntity(props);
  }

  /**
   * Calculates the maximum continuous hours available in any day of the week
   * @param availability The availability schedule
   * @returns The maximum number of continuous hours available
   */
  private static calculateMaxAvailableHours(
    availability: Availability,
  ): number {
    const availableDays = availability.getAvailableDays();
    let maxHours = 0;

    for (const day of availableDays) {
      const scheduleForDay = availability.getScheduleForDay(day);

      for (const timeRange of scheduleForDay) {
        const hours = this.calculateHoursInRange(timeRange);
        if (hours > maxHours) {
          maxHours = hours;
        }
      }
    }

    return maxHours;
  }

  /**
   * Calculates the number of hours in a time range string (e.g., "08:00-18:00")
   * @param timeRange Time range in format "HH:MM-HH:MM"
   * @returns Number of hours in the range
   */
  private static calculateHoursInRange(timeRange: string): number {
    const [startTime, endTime] = timeRange.split('-');

    const startHour = parseInt(startTime.split(':')[0]);
    const startMinute = parseInt(startTime.split(':')[1]);
    const endHour = parseInt(endTime.split(':')[0]);
    const endMinute = parseInt(endTime.split(':')[1]);

    const startTotalMinutes = startHour * 60 + startMinute;
    const endTotalMinutes = endHour * 60 + endMinute;

    const totalMinutes = endTotalMinutes - startTotalMinutes;
    return Math.floor(totalMinutes / 60);
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string {
    return this.props.description;
  }

  get capacitiy(): number {
    return this.props.capacitiy;
  }

  get usageRules(): string {
    return this.props.usageRules;
  }

  get minReservationHours(): number {
    return this.props.minReservationHours;
  }

  get maxReservationHours(): number {
    return this.props.maxReservationHours;
  }

  get availability() {
    return this.props.availability;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  toObject() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      capacitiy: this.capacitiy,
      usageRules: this.usageRules,
      minReservationHours: this.minReservationHours,
      maxReservationHours: this.maxReservationHours,
      availability: this.availability.toObject(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
