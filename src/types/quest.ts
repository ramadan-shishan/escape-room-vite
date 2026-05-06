const QuestType = {
  All: 'all',
  Adventure: 'adventure',
  Horror: 'horror',
  Mystic: 'mystic',
  Detective: 'detective',
  SciFi: 'sciFi',
} as const;

type QuestTypeValue = (typeof QuestType)[keyof typeof QuestType];

const QuestLevel = {
  Any: 'any',
  Easy: 'easy',
  Middle: 'middle',
  Hard: 'hard',
} as const;

type QuestLevelValue = (typeof QuestLevel)[keyof typeof QuestLevel];

const QuestLevelLabel: Record<QuestLevelValue, string> = {
  [QuestLevel.Any]: 'Любой',
  [QuestLevel.Easy]: 'Лёгкий',
  [QuestLevel.Middle]: 'Средний',
  [QuestLevel.Hard]: 'Сложный',
};

export {
  QuestType,
  QuestLevel,
  QuestLevelLabel,
  type QuestTypeValue,
  type QuestLevelValue,
};
