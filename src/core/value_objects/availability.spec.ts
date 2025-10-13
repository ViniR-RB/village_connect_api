import {
  Availability,
  DayOfWeek,
  TimeRange,
} from '@/core/value_objects/availability';

describe('Availability Value Object', () => {
  describe('TimeRange', () => {
    it('should create valid time range', () => {
      const timeRange = new TimeRange('08:00', '18:00');
      expect(timeRange.startTime).toBe('08:00');
      expect(timeRange.endTime).toBe('18:00');
      expect(timeRange.toString()).toBe('08:00-18:00');
    });

    it('should validate time format', () => {
      expect(() => new TimeRange('25:00', '18:00')).toThrow(
        'Invalid start time format',
      );
      expect(() => new TimeRange('08:00', '24:60')).toThrow(
        'Invalid end time format',
      );
    });

    it('should validate start time before end time', () => {
      expect(() => new TimeRange('18:00', '08:00')).toThrow(
        'Start time must be before end time',
      );
    });

    it('should parse from string correctly', () => {
      const timeRange = TimeRange.fromString('09:30-17:45');
      expect(timeRange.startTime).toBe('09:30');
      expect(timeRange.endTime).toBe('17:45');
    });

    it('should check if time is included in range', () => {
      const timeRange = new TimeRange('08:00', '18:00');
      expect(timeRange.includes('10:30')).toBe(true);
      expect(timeRange.includes('07:00')).toBe(false);
      expect(timeRange.includes('19:00')).toBe(false);
    });

    it('should detect overlaps', () => {
      const range1 = new TimeRange('08:00', '12:00');
      const range2 = new TimeRange('10:00', '14:00');
      const range3 = new TimeRange('13:00', '17:00');

      expect(range1.overlaps(range2)).toBe(true);
      expect(range2.overlaps(range3)).toBe(true);
      expect(range1.overlaps(range3)).toBe(false);
    });
  });

  describe('Availability', () => {
    it('should create availability with schedule', () => {
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-12:00', '14:00-18:00'],
        [DayOfWeek.TUESDAY]: ['09:00-17:00'],
      });

      expect(availability.getScheduleForDay(DayOfWeek.MONDAY)).toEqual([
        '08:00-12:00',
        '14:00-18:00',
      ]);
      expect(availability.getScheduleForDay(DayOfWeek.TUESDAY)).toEqual([
        '09:00-17:00',
      ]);
      expect(availability.getScheduleForDay(DayOfWeek.WEDNESDAY)).toEqual([]);
    });

    it('should check availability for specific day and time', () => {
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-18:00'],
      });

      expect(availability.isAvailable(DayOfWeek.MONDAY, '10:00')).toBe(true);
      expect(availability.isAvailable(DayOfWeek.MONDAY, '19:00')).toBe(false);
      expect(availability.isAvailable(DayOfWeek.TUESDAY, '10:00')).toBe(false);
    });

    it('should add time range to existing day', () => {
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-12:00'],
      });

      availability.addTimeRange(DayOfWeek.MONDAY, '14:00-18:00');
      expect(availability.getScheduleForDay(DayOfWeek.MONDAY)).toEqual([
        '08:00-12:00',
        '14:00-18:00',
      ]);
    });

    it('should prevent overlapping time ranges', () => {
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-12:00'],
      });

      expect(() =>
        availability.addTimeRange(DayOfWeek.MONDAY, '10:00-14:00'),
      ).toThrow(
        'Time range 10:00-14:00 overlaps with existing range 08:00-12:00 on monday',
      );
    });

    it('should remove time range', () => {
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-12:00', '14:00-18:00'],
      });

      availability.removeTimeRange(DayOfWeek.MONDAY, '08:00-12:00');
      expect(availability.getScheduleForDay(DayOfWeek.MONDAY)).toEqual([
        '14:00-18:00',
      ]);
    });

    it('should convert to and from object', () => {
      const data = {
        [DayOfWeek.MONDAY]: ['08:00-18:00'],
        [DayOfWeek.FRIDAY]: ['09:00-17:00', '19:00-22:00'],
      };

      const availability = Availability.fromObject(data);
      const converted = availability.toObject();

      expect(converted).toEqual(data);
    });

    it('should create business hours preset', () => {
      const businessHours = Availability.createBusinessHours();

      expect(businessHours.isAvailable(DayOfWeek.MONDAY, '09:00')).toBe(true);
      expect(businessHours.isAvailable(DayOfWeek.SATURDAY, '09:00')).toBe(
        false,
      );
      expect(businessHours.getAvailableDays()).toHaveLength(5);
    });

    it('should create always available preset', () => {
      const alwaysAvailable = Availability.createAlwaysAvailable();

      expect(alwaysAvailable.isAvailable(DayOfWeek.SUNDAY, '23:30')).toBe(true);
      expect(alwaysAvailable.getAvailableDays()).toHaveLength(7);
    });

    it('should return string representation', () => {
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-18:00'],
      });

      const str = availability.toString();
      expect(str).toContain('monday: ["08:00-18:00"]');
    });
  });
});

// Exemplo de uso prático
describe('Availability - Exemplos de Uso', () => {
  it('exemplo: disponibilidade de um serviço', () => {
    // Criar disponibilidade para um serviço de entrega
    const deliveryService = new Availability({
      [DayOfWeek.MONDAY]: ['08:00-22:00'],
      [DayOfWeek.TUESDAY]: ['08:00-22:00'],
      [DayOfWeek.WEDNESDAY]: ['08:00-22:00'],
      [DayOfWeek.THURSDAY]: ['08:00-22:00'],
      [DayOfWeek.FRIDAY]: ['08:00-22:00'],
      [DayOfWeek.SATURDAY]: ['09:00-20:00'],
      [DayOfWeek.SUNDAY]: ['10:00-18:00'],
    });

    // Verificar se está disponível
    expect(deliveryService.isAvailable(DayOfWeek.MONDAY, '15:30')).toBe(true);
    expect(deliveryService.isAvailable(DayOfWeek.SUNDAY, '19:00')).toBe(false);

    // Converter para JSON para armazenamento
    const jsonData = deliveryService.toObject();

    // Recriar a partir dos dados salvos
    const restoredAvailability = Availability.fromObject(jsonData);
    expect(restoredAvailability.isAvailable(DayOfWeek.MONDAY, '15:30')).toBe(
      true,
    );
  });

  it('exemplo: horário de funcionamento com pausa para almoço', () => {
    const restaurant = new Availability({
      [DayOfWeek.MONDAY]: ['11:00-14:00', '18:00-22:00'],
      [DayOfWeek.TUESDAY]: ['11:00-14:00', '18:00-22:00'],
      [DayOfWeek.WEDNESDAY]: ['11:00-14:00', '18:00-22:00'],
      [DayOfWeek.THURSDAY]: ['11:00-14:00', '18:00-22:00'],
      [DayOfWeek.FRIDAY]: ['11:00-14:00', '18:00-23:00'],
      [DayOfWeek.SATURDAY]: ['11:00-23:00'],
      [DayOfWeek.SUNDAY]: ['11:00-21:00'],
    });

    // Durante o almoço está aberto
    expect(restaurant.isAvailable(DayOfWeek.MONDAY, '12:30')).toBe(true);
    // Durante a tarde está fechado
    expect(restaurant.isAvailable(DayOfWeek.MONDAY, '16:00')).toBe(false);
    // Durante o jantar está aberto
    expect(restaurant.isAvailable(DayOfWeek.MONDAY, '19:30')).toBe(true);
  });
});
