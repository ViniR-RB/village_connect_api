import { Availability, DayOfWeek } from '@/core/value_objects/availability';
import CommonAreaEntity from '@/modules/condominium/domain/entities/common_area.entity';

/**
 * Constantes de áreas comuns predefinidas para uso em testes e desenvolvimento
 * Seguindo o padrão do projeto para facilitar reutilização
 */
export class DefaultCommonAreas {
  /**
   * Salão de Festas - Área para eventos e comemorações
   */
  static readonly SALAO_DE_FESTAS = CommonAreaEntity.create(
    {
      name: 'Salão de Festas',
      description:
        'Amplo salão equipado com som, iluminação e cozinha completa para realização de festas e eventos sociais dos moradores',
      capacitiy: 80,
      usageRules: `
        - Reserva deve ser feita com mínimo de 7 dias de antecedência
        - Proibido o uso de som após 22h
        - Obrigatório deixar o local limpo após o uso
        - Taxa de limpeza de R$ 150,00 será cobrada em caso de não cumprimento
        - Máximo de 80 pessoas
        - Uso exclusivo para moradores e convidados
      `.trim(),
      minReservationHours: 4,
      maxReservationHours: 12,
      availability: new Availability({
        [DayOfWeek.FRIDAY]: ['18:00-23:59'],
        [DayOfWeek.SATURDAY]: ['08:00-23:59'],
        [DayOfWeek.SUNDAY]: ['08:00-22:00'],
      }),
    },
    'common-area-001-salao-festas',
  );

  /**
   * Churrasqueira - Área gourmet externa
   */
  static readonly CHURRASQUEIRA = CommonAreaEntity.create(
    {
      name: 'Churrasqueira',
      description:
        'Área gourmet externa com churrasqueira, pia, bancadas e área coberta para confraternizações familiares',
      capacitiy: 25,
      usageRules: `
        - Reserva deve ser feita com mínimo de 3 dias de antecedência
        - Horário limite até 22h
        - Trazer próprio carvão e utensílios
        - Deixar a churrasqueira limpa após o uso
        - Não é permitido música alta
        - Máximo de 25 pessoas
      `.trim(),
      minReservationHours: 2,
      maxReservationHours: 8,
      availability: new Availability({
        [DayOfWeek.TUESDAY]: ['16:00-22:00'],
        [DayOfWeek.WEDNESDAY]: ['16:00-22:00'],
        [DayOfWeek.THURSDAY]: ['16:00-22:00'],
        [DayOfWeek.FRIDAY]: ['16:00-22:00'],
        [DayOfWeek.SATURDAY]: ['09:00-22:00'],
        [DayOfWeek.SUNDAY]: ['09:00-22:00'],
      }),
    },
    'common-area-002-churrasqueira',
  );

  /**
   * Piscina - Área de lazer aquático
   */
  static readonly PISCINA = CommonAreaEntity.create(
    {
      name: 'Piscina',
      description:
        'Piscina adulto e infantil com área de descanso, espreguiçadeiras e vestiários para uso recreativo',
      capacitiy: 40,
      usageRules: `
        - Uso exclusivo para moradores e acompanhantes
        - Crianças menores de 12 anos devem estar acompanhadas
        - Proibido alimentos e bebidas na área da piscina
        - Uso de chinelos antiderrapantes obrigatório
        - Banho obrigatório antes de entrar na piscina
        - Respeitar horário de funcionamento
        - Máximo de 40 pessoas simultaneamente
      `.trim(),
      minReservationHours: 1,
      maxReservationHours: 4,
      availability: new Availability({
        [DayOfWeek.MONDAY]: ['06:00-22:00'],
        [DayOfWeek.TUESDAY]: ['06:00-22:00'],
        [DayOfWeek.WEDNESDAY]: ['06:00-22:00'],
        [DayOfWeek.THURSDAY]: ['06:00-22:00'],
        [DayOfWeek.FRIDAY]: ['06:00-22:00'],
        [DayOfWeek.SATURDAY]: ['08:00-20:00'],
        [DayOfWeek.SUNDAY]: ['08:00-20:00'],
      }),
    },
    'common-area-003-piscina',
  );

  /**
   * Academia - Espaço fitness
   */
  static readonly ACADEMIA = CommonAreaEntity.create(
    {
      name: 'Academia',
      description:
        'Espaço fitness equipado com aparelhos de musculação, esteiras, bicicletas ergométricas e área para exercícios funcionais',
      capacitiy: 15,
      usageRules: `
        - Uso de tênis e roupas adequadas obrigatório
        - Levar toalha para uso nos equipamentos
        - Limpar equipamentos após o uso
        - Não é permitido deixar pesos no chão
        - Respeitar outros usuários
        - Máximo de 15 pessoas simultaneamente
        - Menores de 16 anos acompanhados de responsável
      `.trim(),
      minReservationHours: 1,
      maxReservationHours: 3,
      availability: new Availability({
        [DayOfWeek.MONDAY]: ['06:00-23:00'],
        [DayOfWeek.TUESDAY]: ['06:00-23:00'],
        [DayOfWeek.WEDNESDAY]: ['06:00-23:00'],
        [DayOfWeek.THURSDAY]: ['06:00-23:00'],
        [DayOfWeek.FRIDAY]: ['06:00-23:00'],
        [DayOfWeek.SATURDAY]: ['07:00-21:00'],
        [DayOfWeek.SUNDAY]: ['07:00-21:00'],
      }),
    },
    'common-area-004-academia',
  );

  /**
   * Quadra Poliesportiva - Espaço para esportes
   */
  static readonly QUADRA_POLIESPORTIVA = CommonAreaEntity.create(
    {
      name: 'Quadra Poliesportiva',
      description:
        'Quadra coberta para prática de futebol de salão, vôlei, basquete e outros esportes, com vestiários',
      capacitiy: 20,
      usageRules: `
        - Uso de tênis com sola branca obrigatório
        - Reserva deve ser feita com antecedência
        - Respeitar horário reservado
        - Não é permitido pendurar nas cestas de basquete
        - Guardar equipamentos após o uso
        - Máximo de 20 pessoas
        - Uso de equipamentos de proteção recomendado
      `.trim(),
      minReservationHours: 1,
      maxReservationHours: 3,
      availability: new Availability({
        [DayOfWeek.MONDAY]: ['07:00-22:00'],
        [DayOfWeek.TUESDAY]: ['07:00-22:00'],
        [DayOfWeek.WEDNESDAY]: ['07:00-22:00'],
        [DayOfWeek.THURSDAY]: ['07:00-22:00'],
        [DayOfWeek.FRIDAY]: ['07:00-22:00'],
        [DayOfWeek.SATURDAY]: ['08:00-20:00'],
        [DayOfWeek.SUNDAY]: ['08:00-20:00'],
      }),
    },
    'common-area-005-quadra-poliesportiva',
  );

  /**
   * Playground - Área infantil
   */
  static readonly PLAYGROUND = CommonAreaEntity.create(
    {
      name: 'Playground',
      description:
        'Área recreativa infantil com brinquedos seguros, piso emborrachado e bancos para os responsáveis',
      capacitiy: 30,
      usageRules: `
        - Crianças devem estar sempre acompanhadas de responsável
        - Idade recomendada: 3 a 12 anos
        - Não é permitido alimentos no playground
        - Usar roupas e calçados adequados
        - Respeitar outros usuários
        - Não subir nos brinquedos de forma inadequada
        - Máximo de 30 pessoas (incluindo responsáveis)
      `.trim(),
      minReservationHours: 1,
      maxReservationHours: 4,
      availability: new Availability({
        [DayOfWeek.MONDAY]: ['08:00-20:00'],
        [DayOfWeek.TUESDAY]: ['08:00-20:00'],
        [DayOfWeek.WEDNESDAY]: ['08:00-20:00'],
        [DayOfWeek.THURSDAY]: ['08:00-20:00'],
        [DayOfWeek.FRIDAY]: ['08:00-20:00'],
        [DayOfWeek.SATURDAY]: ['08:00-18:00'],
        [DayOfWeek.SUNDAY]: ['08:00-18:00'],
      }),
    },
    'common-area-006-playground',
  );

  /**
   * Sala de Reuniões - Espaço corporativo
   */
  static readonly SALA_REUNIOES = CommonAreaEntity.create(
    {
      name: 'Sala de Reuniões',
      description:
        'Sala equipada com mesa para 12 pessoas, projetor, tela, ar-condicionado e Wi-Fi para reuniões profissionais',
      capacitiy: 12,
      usageRules: `
        - Reserva deve ser feita com mínimo de 24h de antecedência
        - Uso exclusivo para reuniões de trabalho
        - Manter silêncio e ambiente profissional
        - Deixar a sala organizada após o uso
        - Wi-Fi disponível mediante solicitação da senha
        - Não é permitido consumo de alimentos
        - Máximo de 12 pessoas
      `.trim(),
      minReservationHours: 1,
      maxReservationHours: 8,
      availability: new Availability({
        [DayOfWeek.MONDAY]: ['08:00-18:00'],
        [DayOfWeek.TUESDAY]: ['08:00-18:00'],
        [DayOfWeek.WEDNESDAY]: ['08:00-18:00'],
        [DayOfWeek.THURSDAY]: ['08:00-18:00'],
        [DayOfWeek.FRIDAY]: ['08:00-18:00'],
      }),
    },
    'common-area-007-sala-reunioes',
  );

  /**
   * Jardim Zen - Área de contemplação
   */
  static readonly JARDIM_ZEN = CommonAreaEntity.create(
    {
      name: 'Jardim Zen',
      description:
        'Espaço tranquilo com jardim japonês, bancos e área para meditação e relaxamento em meio à natureza',
      capacitiy: 15,
      usageRules: `
        - Ambiente de silêncio e contemplação
        - Proibido música alta ou conversas em tom elevado
        - Não é permitido danificar plantas ou decoração
        - Uso de calçados adequados
        - Não deixar lixo no local
        - Respeitar outros usuários
        - Máximo de 15 pessoas simultaneamente
      `.trim(),
      minReservationHours: 1,
      maxReservationHours: 3,
      availability: new Availability({
        [DayOfWeek.MONDAY]: ['06:00-21:00'],
        [DayOfWeek.TUESDAY]: ['06:00-21:00'],
        [DayOfWeek.WEDNESDAY]: ['06:00-21:00'],
        [DayOfWeek.THURSDAY]: ['06:00-21:00'],
        [DayOfWeek.FRIDAY]: ['06:00-21:00'],
        [DayOfWeek.SATURDAY]: ['07:00-20:00'],
        [DayOfWeek.SUNDAY]: ['07:00-20:00'],
      }),
    },
    'common-area-008-jardim-zen',
  );

  /**
   * Retorna todas as áreas comuns padrão
   */
  static getAllDefaultAreas(): CommonAreaEntity[] {
    return [
      this.SALAO_DE_FESTAS,
      this.CHURRASQUEIRA,
      this.PISCINA,
      this.ACADEMIA,
      this.QUADRA_POLIESPORTIVA,
      this.PLAYGROUND,
      this.SALA_REUNIOES,
      this.JARDIM_ZEN,
    ];
  }

  /**
   * Retorna áreas comuns por tipo de uso
   */
  static getAreasByType() {
    return {
      recreativas: [this.PISCINA, this.PLAYGROUND, this.JARDIM_ZEN],
      eventos: [this.SALAO_DE_FESTAS, this.CHURRASQUEIRA],
      esportivas: [this.ACADEMIA, this.QUADRA_POLIESPORTIVA],
      corporativas: [this.SALA_REUNIOES],
    };
  }

  /**
   * Retorna áreas disponíveis por período do dia
   */
  static getAreasByTimeOfDay() {
    return {
      matutinas: [
        this.ACADEMIA,
        this.PISCINA,
        this.JARDIM_ZEN,
        this.QUADRA_POLIESPORTIVA,
      ],
      vespertinas: [this.PLAYGROUND, this.SALA_REUNIOES, this.CHURRASQUEIRA],
      noturnas: [
        this.SALAO_DE_FESTAS,
        this.ACADEMIA,
        this.QUADRA_POLIESPORTIVA,
      ],
    };
  }
}
