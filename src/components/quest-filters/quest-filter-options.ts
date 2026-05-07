import {
  QuestLevel,
  QuestType,
  type QuestLevelValue,
  type QuestTypeValue,
} from '../../types/quest';

type QuestTypeOption = {
  id: string;
  value: QuestTypeValue;
  label: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
};

type QuestLevelOption = {
  id: string;
  value: QuestLevelValue;
  label: string;
};

const questTypeOptions: QuestTypeOption[] = [
  {
    id: 'all',
    value: QuestType.All,
    label: 'Все квесты',
    icon: '#icon-all-quests',
    iconWidth: 26,
    iconHeight: 30,
  },
  {
    id: 'adventure',
    value: QuestType.Adventure,
    label: 'Приключения',
    icon: '#icon-adventure',
    iconWidth: 36,
    iconHeight: 30,
  },
  {
    id: 'horror',
    value: QuestType.Horror,
    label: 'Ужасы',
    icon: '#icon-horror',
    iconWidth: 30,
    iconHeight: 30,
  },
  {
    id: 'mystic',
    value: QuestType.Mystic,
    label: 'Мистика',
    icon: '#icon-mystic',
    iconWidth: 30,
    iconHeight: 30,
  },
  {
    id: 'detective',
    value: QuestType.Detective,
    label: 'Детектив',
    icon: '#icon-detective',
    iconWidth: 40,
    iconHeight: 30,
  },
  {
    id: 'sciFi',
    value: QuestType.SciFi,
    label: 'Sci-fi',
    icon: '#icon-sci-fi',
    iconWidth: 28,
    iconHeight: 30,
  },
];

const questLevelOptions: QuestLevelOption[] = [
  { id: 'any', value: QuestLevel.Any, label: 'Любой' },
  { id: 'easy', value: QuestLevel.Easy, label: 'Лёгкий' },
  { id: 'middle', value: QuestLevel.Middle, label: 'Средний' },
  { id: 'hard', value: QuestLevel.Hard, label: 'Сложный' },
];

export { questTypeOptions, questLevelOptions };
