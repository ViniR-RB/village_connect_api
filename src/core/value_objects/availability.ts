export enum DayOfWeek {
  MONDAY = 'monday',
  TUESDAY = 'tuesday',
  WEDNESDAY = 'wednesday',
  THURSDAY = 'thursday',
  FRIDAY = 'friday',
  SATURDAY = 'saturday',
  SUNDAY = 'sunday',
}

export class TimeRange {
  constructor(
    public readonly startTime: string,
    public readonly endTime: string,
  ) {
    this.validate();
  }

  private validate(): void {
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

    if (!timeRegex.test(this.startTime)) {
      throw new Error(
        'Invalid start time format. Expected HH:MM (24-hour format)',
      );
    }

    if (!timeRegex.test(this.endTime)) {
      throw new Error(
        'Invalid end time format. Expected HH:MM (24-hour format)',
      );
    }

    if (this.startTime >= this.endTime) {
      throw new Error('Start time must be before end time');
    }
  }

  toString(): string {
    return `${this.startTime}-${this.endTime}`;
  }

  static fromString(timeRangeStr: string): TimeRange {
    const parts = timeRangeStr.split('-');
    if (parts.length !== 2) {
      throw new Error('Invalid time range format. Expected "HH:MM-HH:MM"');
    }
    return new TimeRange(parts[0].trim(), parts[1].trim());
  }

  // Verifica se um horário específico está dentro do range
  includes(time: string): boolean {
    return time >= this.startTime && time <= this.endTime;
  }

  // Verifica se há sobreposição com outro TimeRange
  overlaps(other: TimeRange): boolean {
    return this.startTime < other.endTime && this.endTime > other.startTime;
  }
}

interface AvailabilityData {
  [DayOfWeek.MONDAY]?: string[];
  [DayOfWeek.TUESDAY]?: string[];
  [DayOfWeek.WEDNESDAY]?: string[];
  [DayOfWeek.THURSDAY]?: string[];
  [DayOfWeek.FRIDAY]?: string[];
  [DayOfWeek.SATURDAY]?: string[];
  [DayOfWeek.SUNDAY]?: string[];
}

export class Availability {
  private readonly schedule: Map<DayOfWeek, TimeRange[]>;

  constructor(availabilityData: AvailabilityData = {}) {
    this.schedule = new Map();
    this.parseAndValidate(availabilityData);
  }

  private parseAndValidate(data: AvailabilityData): void {
    Object.entries(data).forEach(([day, timeRanges]) => {
      const dayOfWeek = day as DayOfWeek;

      if (!Object.values(DayOfWeek).includes(dayOfWeek)) {
        throw new Error(`Invalid day of week: ${day}`);
      }

      if (timeRanges && timeRanges.length > 0) {
        const parsedRanges = timeRanges.map(rangeStr =>
          TimeRange.fromString(rangeStr),
        );
        this.validateNoOverlaps(parsedRanges, dayOfWeek);
        this.schedule.set(dayOfWeek, parsedRanges);
      }
    });
  }

  private validateNoOverlaps(ranges: TimeRange[], day: DayOfWeek): void {
    for (let i = 0; i < ranges.length; i++) {
      for (let j = i + 1; j < ranges.length; j++) {
        if (ranges[i].overlaps(ranges[j])) {
          throw new Error(
            `Time ranges overlap on ${day}: ${ranges[i].toString()} and ${ranges[j].toString()}`,
          );
        }
      }
    }
  }

  // Adiciona um horário de disponibilidade para um dia
  addTimeRange(day: DayOfWeek, timeRange: string): void {
    const newRange = TimeRange.fromString(timeRange);
    const existingRanges = this.schedule.get(day) || [];

    // Verifica sobreposição com horários existentes
    existingRanges.forEach(existing => {
      if (existing.overlaps(newRange)) {
        throw new Error(
          `Time range ${timeRange} overlaps with existing range ${existing.toString()} on ${day}`,
        );
      }
    });

    this.schedule.set(
      day,
      [...existingRanges, newRange].sort((a, b) =>
        a.startTime.localeCompare(b.startTime),
      ),
    );
  }

  // Remove um horário específico de um dia
  removeTimeRange(day: DayOfWeek, timeRange: string): void {
    const ranges = this.schedule.get(day);
    if (!ranges) return;

    const filteredRanges = ranges.filter(
      range => range.toString() !== timeRange,
    );

    if (filteredRanges.length === 0) {
      this.schedule.delete(day);
    } else {
      this.schedule.set(day, filteredRanges);
    }
  }

  // Verifica se está disponível em um dia e horário específico
  isAvailable(day: DayOfWeek, time: string): boolean {
    const ranges = this.schedule.get(day);
    if (!ranges || ranges.length === 0) return false;

    return ranges.some(range => range.includes(time));
  }

  // Obtém os horários de um dia específico
  getScheduleForDay(day: DayOfWeek): string[] {
    const ranges = this.schedule.get(day);
    return ranges ? ranges.map(range => range.toString()) : [];
  }

  // Obtém todos os dias com disponibilidade
  getAvailableDays(): DayOfWeek[] {
    return Array.from(this.schedule.keys());
  }

  // Verifica se tem alguma disponibilidade
  hasAnyAvailability(): boolean {
    return this.schedule.size > 0;
  }

  // Converte para o formato de objeto simples
  toObject() {
    const result = {};

    this.schedule.forEach((ranges, day) => {
      result[day] = ranges.map(range => range.toString());
    });

    return result;
  }

  // Cria uma instância a partir de um objeto simples
  static fromObject(data: AvailabilityData): Availability {
    return new Availability(data);
  }

  // Cria disponibilidade padrão (segunda a sexta, 8h às 18h)
  static createBusinessHours(): Availability {
    return new Availability({
      [DayOfWeek.MONDAY]: ['08:00-18:00'],
      [DayOfWeek.TUESDAY]: ['08:00-18:00'],
      [DayOfWeek.WEDNESDAY]: ['08:00-18:00'],
      [DayOfWeek.THURSDAY]: ['08:00-18:00'],
      [DayOfWeek.FRIDAY]: ['08:00-18:00'],
    });
  }

  // Cria disponibilidade 24h para todos os dias
  static createAlwaysAvailable(): Availability {
    return new Availability({
      [DayOfWeek.MONDAY]: ['00:00-23:59'],
      [DayOfWeek.TUESDAY]: ['00:00-23:59'],
      [DayOfWeek.WEDNESDAY]: ['00:00-23:59'],
      [DayOfWeek.THURSDAY]: ['00:00-23:59'],
      [DayOfWeek.FRIDAY]: ['00:00-23:59'],
      [DayOfWeek.SATURDAY]: ['00:00-23:59'],
      [DayOfWeek.SUNDAY]: ['00:00-23:59'],
    });
  }

  toString(): string {
    const schedule: string[] = [];
    this.schedule.forEach((ranges, day) => {
      schedule.push(
        `${day}: [${ranges.map(r => `"${r.toString()}"`).join(', ')}]`,
      );
    });
    return `{${schedule.join(', ')}}`;
  }
}
