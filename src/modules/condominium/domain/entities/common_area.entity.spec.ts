import { Availability, DayOfWeek } from '@/core/value_objects/availability';
import CommonAreaEntity from '@/modules/condominium/domain/entities/common_area.entity';
import { DefaultCommonAreas } from '../../../../../test/constants/condominium/common_area.constants';

describe('CommonAreaEntity', () => {
  describe('Constructor and Factory Methods', () => {
    it('should create CommonAreaEntity with valid data using create method', () => {
      // Arrange
      const commonAreaData = {
        name: 'Sala de Jogos',
        description:
          'Sala equipada com mesa de sinuca, pebolim e jogos de tabuleiro para entretenimento',
        capacitiy: 20,
        usageRules:
          'Manter silêncio após 22h. Guardar jogos após o uso. Máximo 20 pessoas.',
        minReservationHours: 1,
        maxReservationHours: 4,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['14:00-22:00'],
          [DayOfWeek.TUESDAY]: ['14:00-22:00'],
          [DayOfWeek.WEDNESDAY]: ['14:00-22:00'],
        }),
      };

      // Act
      const commonArea = CommonAreaEntity.create(commonAreaData);

      // Assert
      expect(commonArea).toBeInstanceOf(CommonAreaEntity);
      expect(commonArea.name).toBe('Sala de Jogos');
      expect(commonArea.description).toBe(
        'Sala equipada com mesa de sinuca, pebolim e jogos de tabuleiro para entretenimento',
      );
      expect(commonArea.capacitiy).toBe(20);
      expect(commonArea.usageRules).toBe(
        'Manter silêncio após 22h. Guardar jogos após o uso. Máximo 20 pessoas.',
      );
      expect(commonArea.minReservationHours).toBe(1);
      expect(commonArea.maxReservationHours).toBe(4);
      expect(commonArea.availability).toBeInstanceOf(Availability);
      expect(commonArea.id).toBeDefined();
      expect(commonArea.id).toHaveLength(36); // UUID length
      expect(commonArea.createdAt).toBeInstanceOf(Date);
      expect(commonArea.updatedAt).toBeInstanceOf(Date);
    });

    it('should create CommonAreaEntity with custom ID', () => {
      // Arrange
      const customId = 'custom-area-123';
      const commonAreaData = {
        name: 'Área Teste',
        description: 'Área de teste para validação com ID customizado',
        capacitiy: 10,
        usageRules: 'Regras de teste',
        minReservationHours: 2,
        maxReservationHours: 6,
        availability: new Availability({
          [DayOfWeek.SATURDAY]: ['09:00-18:00'],
        }),
      };

      // Act
      const commonArea = CommonAreaEntity.create(commonAreaData, customId);

      // Assert
      expect(commonArea.id).toBe(customId);
      expect(commonArea.name).toBe('Área Teste');
      expect(commonArea.description).toBe(
        'Área de teste para validação com ID customizado',
      );
    });

    it('should create CommonAreaEntity from existing data using fromData method', () => {
      // Arrange
      const existingData = {
        id: 'existing-area-456',
        name: 'Área Existente',
        description: 'Área criada anteriormente no sistema',
        capacitiy: 30,
        usageRules: 'Regras já estabelecidas',
        minReservationHours: 1,
        maxReservationHours: 8,
        availability: new Availability({
          [DayOfWeek.FRIDAY]: ['18:00-22:00'],
          [DayOfWeek.SATURDAY]: ['10:00-22:00'],
        }),
        createdAt: new Date('2024-01-15T10:00:00.000Z'),
        updatedAt: new Date('2024-01-20T14:30:00.000Z'),
      };

      // Act
      const commonArea = CommonAreaEntity.fromData(existingData);

      // Assert
      expect(commonArea.id).toBe('existing-area-456');
      expect(commonArea.name).toBe('Área Existente');
      expect(commonArea.createdAt).toEqual(
        new Date('2024-01-15T10:00:00.000Z'),
      );
      expect(commonArea.updatedAt).toEqual(
        new Date('2024-01-20T14:30:00.000Z'),
      );
    });
  });

  describe('Validations', () => {
    it('should throw error when name is too short', () => {
      // Arrange
      const invalidData = {
        name: 'A',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 4,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-18:00'],
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Name must have at least 2 characters',
      );
    });

    it('should throw error when description is too short', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Curta',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 4,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-18:00'],
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Description must have at least 10 characters',
      );
    });

    it('should throw error when capacity is zero or negative', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 0,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 4,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-18:00'],
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Capacity must be greater than 0',
      );
    });

    it('should throw error when minReservationHours is zero or negative', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 0,
        maxReservationHours: 4,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-18:00'],
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Minimum reservation hours must be greater than 0',
      );
    });

    it('should throw error when maxReservationHours is zero or negative', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: -2,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-18:00'],
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Maximum reservation hours must be greater than 0',
      );
    });

    it('should throw error when minReservationHours is greater than maxReservationHours', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 6,
        maxReservationHours: 4,
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-18:00'],
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Minimum reservation hours cannot be greater than maximum',
      );
    });

    it('should throw error when availability has no time slots', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 4,
        availability: new Availability({}), // Empty availability
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Common area must have at least one available time slot',
      );
    });

    it('should throw error when maxReservationHours exceeds longest available period', () => {
      // Arrange
      const invalidData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 12, // 12 hours but only 4 hours available (14:00-18:00)
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['14:00-18:00'], // Only 4 hours available
        }),
      };

      // Act & Assert
      expect(() => CommonAreaEntity.create(invalidData)).toThrow(
        'Maximum reservation hours (12) cannot exceed the longest available continuous period (4 hours)',
      );
    });

    it('should allow maxReservationHours equal to longest available period', () => {
      // Arrange
      const validData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 10, // Exactly 10 hours available (08:00-18:00)
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['08:00-18:00'], // 10 hours available
        }),
      };

      // Act
      const commonArea = CommonAreaEntity.create(validData);

      // Assert
      expect(commonArea).toBeInstanceOf(CommonAreaEntity);
      expect(commonArea.maxReservationHours).toBe(10);
    });

    it('should calculate max hours correctly across multiple days', () => {
      // Arrange
      const validData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 14, // Should match Saturday's 14 hours (08:00-22:00)
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['09:00-17:00'], // 8 hours
          [DayOfWeek.SATURDAY]: ['08:00-22:00'], // 14 hours (longest)
          [DayOfWeek.SUNDAY]: ['10:00-20:00'], // 10 hours
        }),
      };

      // Act
      const commonArea = CommonAreaEntity.create(validData);

      // Assert
      expect(commonArea).toBeInstanceOf(CommonAreaEntity);
      expect(commonArea.maxReservationHours).toBe(14);
    });

    it('should handle multiple time ranges in a single day', () => {
      // Arrange
      const validData = {
        name: 'Nome Válido',
        description: 'Descrição válida com mais de dez caracteres',
        capacitiy: 10,
        usageRules: 'Regras válidas',
        minReservationHours: 1,
        maxReservationHours: 8, // Should match the longest single range (14:00-22:00 = 8 hours)
        availability: new Availability({
          [DayOfWeek.MONDAY]: ['08:00-12:00', '14:00-22:00'], // 4 hours + 8 hours (but not continuous)
        }),
      };

      // Act
      const commonArea = CommonAreaEntity.create(validData);

      // Assert
      expect(commonArea).toBeInstanceOf(CommonAreaEntity);
      expect(commonArea.maxReservationHours).toBe(8);
    });

    it('should trim whitespace from name and description', () => {
      // Arrange
      const dataWithWhitespace = {
        name: '  Sala com Espaços  ',
        description: '  Descrição com espaços no início e fim  ',
        capacitiy: 15,
        usageRules: 'Regras válidas',
        minReservationHours: 2,
        maxReservationHours: 5,
        availability: new Availability({
          [DayOfWeek.TUESDAY]: ['10:00-16:00'],
        }),
      };

      // Act
      const commonArea = CommonAreaEntity.create(dataWithWhitespace);

      // Assert
      expect(commonArea.name).toBe('Sala com Espaços');
      expect(commonArea.description).toBe(
        'Descrição com espaços no início e fim',
      );
    });
  });

  describe('Getters and Methods', () => {
    it('should return correct values from getters', () => {
      // Arrange
      const availability = new Availability({
        [DayOfWeek.MONDAY]: ['08:00-18:00'],
        [DayOfWeek.FRIDAY]: ['14:00-22:00'],
      });

      const commonAreaData = {
        name: 'Espaço Coworking',
        description: 'Ambiente moderno para trabalho compartilhado',
        capacitiy: 25,
        usageRules: 'Silêncio, limpeza e organização',
        minReservationHours: 2,
        maxReservationHours: 8,
        availability,
      };

      // Act
      const commonArea = CommonAreaEntity.create(commonAreaData);

      // Assert
      expect(commonArea.name).toBe('Espaço Coworking');
      expect(commonArea.description).toBe(
        'Ambiente moderno para trabalho compartilhado',
      );
      expect(commonArea.capacitiy).toBe(25);
      expect(commonArea.usageRules).toBe('Silêncio, limpeza e organização');
      expect(commonArea.minReservationHours).toBe(2);
      expect(commonArea.maxReservationHours).toBe(8);
      expect(commonArea.availability).toBe(availability);
    });

    it('should return correct object representation', () => {
      // Arrange
      const availability = new Availability({
        [DayOfWeek.SATURDAY]: ['09:00-17:00'],
      });

      const commonAreaData = {
        name: 'Biblioteca',
        description: 'Espaço silencioso para leitura e estudos',
        capacitiy: 30,
        usageRules: 'Silêncio absoluto. Não consumir alimentos.',
        minReservationHours: 1,
        maxReservationHours: 6,
        availability,
      };

      const commonArea = CommonAreaEntity.create(commonAreaData);

      // Act
      const objectRepresentation = commonArea.toObject();

      // Assert
      expect(objectRepresentation).toEqual({
        id: commonArea.id,
        name: 'Biblioteca',
        description: 'Espaço silencioso para leitura e estudos',
        capacitiy: 30,
        usageRules: 'Silêncio absoluto. Não consumir alimentos.',
        minReservationHours: 1,
        maxReservationHours: 6,
        availability: availability.toObject(),
        createdAt: commonArea.createdAt,
        updatedAt: commonArea.updatedAt,
      });
    });
  });

  describe('Constants Integration Tests', () => {
    it('should use predefined Salão de Festas from constants', () => {
      // Arrange & Act
      const salaoFestas = DefaultCommonAreas.SALAO_DE_FESTAS;

      // Assert
      expect(salaoFestas).toBeInstanceOf(CommonAreaEntity);
      expect(salaoFestas.name).toBe('Salão de Festas');
      expect(salaoFestas.capacitiy).toBe(80);
      expect(salaoFestas.minReservationHours).toBe(4);
      expect(salaoFestas.maxReservationHours).toBe(12);
      expect(salaoFestas.id).toBe('common-area-001-salao-festas');
      expect(
        salaoFestas.availability.isAvailable(DayOfWeek.SATURDAY, '20:00'),
      ).toBe(true);
      expect(
        salaoFestas.availability.isAvailable(DayOfWeek.MONDAY, '20:00'),
      ).toBe(false);
    });

    it('should use predefined Academia from constants', () => {
      // Arrange & Act
      const academia = DefaultCommonAreas.ACADEMIA;

      // Assert
      expect(academia).toBeInstanceOf(CommonAreaEntity);
      expect(academia.name).toBe('Academia');
      expect(academia.capacitiy).toBe(15);
      expect(academia.minReservationHours).toBe(1);
      expect(academia.maxReservationHours).toBe(3);
      expect(academia.id).toBe('common-area-004-academia');
      expect(academia.availability.isAvailable(DayOfWeek.MONDAY, '07:00')).toBe(
        true,
      );
      expect(academia.availability.isAvailable(DayOfWeek.MONDAY, '23:30')).toBe(
        false,
      );
    });

    it('should get all default common areas', () => {
      // Arrange & Act
      const allAreas = DefaultCommonAreas.getAllDefaultAreas();

      // Assert
      expect(allAreas).toHaveLength(8);
      expect(allAreas.every(area => area instanceof CommonAreaEntity)).toBe(
        true,
      );

      const areaNames = allAreas.map(area => area.name);
      expect(areaNames).toContain('Salão de Festas');
      expect(areaNames).toContain('Churrasqueira');
      expect(areaNames).toContain('Piscina');
      expect(areaNames).toContain('Academia');
      expect(areaNames).toContain('Quadra Poliesportiva');
      expect(areaNames).toContain('Playground');
      expect(areaNames).toContain('Sala de Reuniões');
      expect(areaNames).toContain('Jardim Zen');
    });

    it('should categorize areas by type correctly', () => {
      // Arrange & Act
      const areasByType = DefaultCommonAreas.getAreasByType();

      // Assert
      expect(areasByType.recreativas).toHaveLength(3);
      expect(areasByType.eventos).toHaveLength(2);
      expect(areasByType.esportivas).toHaveLength(2);
      expect(areasByType.corporativas).toHaveLength(1);

      expect(areasByType.recreativas.map(a => a.name)).toContain('Piscina');
      expect(areasByType.eventos.map(a => a.name)).toContain('Salão de Festas');
      expect(areasByType.esportivas.map(a => a.name)).toContain('Academia');
      expect(areasByType.corporativas.map(a => a.name)).toContain(
        'Sala de Reuniões',
      );
    });

    it('should categorize areas by time of day correctly', () => {
      // Arrange & Act
      const areasByTime = DefaultCommonAreas.getAreasByTimeOfDay();

      // Assert
      expect(areasByTime.matutinas).toHaveLength(4);
      expect(areasByTime.vespertinas).toHaveLength(3);
      expect(areasByTime.noturnas).toHaveLength(3);

      expect(areasByTime.matutinas.map(a => a.name)).toContain('Academia');
      expect(areasByTime.vespertinas.map(a => a.name)).toContain('Playground');
      expect(areasByTime.noturnas.map(a => a.name)).toContain(
        'Salão de Festas',
      );
    });
  });

  describe('Business Logic Tests', () => {
    it('should validate that common area can be reserved within min/max hours', () => {
      // Arrange
      const academia = DefaultCommonAreas.ACADEMIA;

      // Act & Assert
      expect(academia.minReservationHours).toBe(1);
      expect(academia.maxReservationHours).toBe(3);

      // Deve permitir reservas entre 1 e 3 horas
      expect(academia.minReservationHours <= 2).toBe(true);
      expect(academia.maxReservationHours >= 2).toBe(true);
    });

    it('should verify availability patterns match expected usage', () => {
      // Arrange
      const salaoFestas = DefaultCommonAreas.SALAO_DE_FESTAS;
      const salaReunioes = DefaultCommonAreas.SALA_REUNIOES;

      // Act & Assert
      // Salão de festas deve estar disponível aos finais de semana
      expect(
        salaoFestas.availability.isAvailable(DayOfWeek.FRIDAY, '20:00'),
      ).toBe(true);
      expect(
        salaoFestas.availability.isAvailable(DayOfWeek.SATURDAY, '15:00'),
      ).toBe(true);

      // Sala de reuniões deve estar disponível em horário comercial
      expect(
        salaReunioes.availability.isAvailable(DayOfWeek.MONDAY, '10:00'),
      ).toBe(true);
      expect(
        salaReunioes.availability.isAvailable(DayOfWeek.TUESDAY, '14:00'),
      ).toBe(true);
      expect(
        salaReunioes.availability.isAvailable(DayOfWeek.SATURDAY, '10:00'),
      ).toBe(false);
    });
  });
});
