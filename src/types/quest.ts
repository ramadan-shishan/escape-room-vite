const QuestType = {
  All: 'all',
  Adventure: 'adventures',
  Horror: 'horror',
  Mystic: 'mystic',
  Detective: 'detective',
  SciFi: 'sci-fi',
} as const;

type QuestTypeValue = (typeof QuestType)[keyof typeof QuestType];

const QuestLevel = {
  Any: 'any',
  Easy: 'easy',
  Middle: 'medium',
  Hard: 'hard',
} as const;

type QuestLevelValue = (typeof QuestLevel)[keyof typeof QuestLevel];

const QuestLevelLabel: Record<QuestLevelValue, string> = {
  [QuestLevel.Any]: 'Любой',
  [QuestLevel.Easy]: 'Лёгкий',
  [QuestLevel.Middle]: 'Средний',
  [QuestLevel.Hard]: 'Сложный',
};

const QuestTypeLabel: Record<QuestTypeValue, string> = {
  [QuestType.All]: 'Все квесты',
  [QuestType.Adventure]: 'Приключения',
  [QuestType.Horror]: 'Ужасы',
  [QuestType.Mystic]: 'Мистика',
  [QuestType.Detective]: 'Детектив',
  [QuestType.SciFi]: 'Sci-fi',
};

type Quest = {
  id: string;
  title: string;
  type: QuestTypeValue;
  level: QuestLevelValue;
  peopleMin: number;
  peopleMax: number;
  imgSrc: string;
  imgSrcSet: string;
  imgWebp: string;
  imgAlt: string;
};

export {
  QuestType,
  QuestLevel,
  QuestTypeLabel,
  QuestLevelLabel,
  type Quest,
  type QuestTypeValue,
  type QuestLevelValue,
};
