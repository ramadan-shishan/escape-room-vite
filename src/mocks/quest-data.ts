import {
  QuestLevel,
  QuestType,
  type Quest,
} from '../types/quest';

const quests: Quest[] = [
  {
    id: '1',
    title: 'Склеп',
    type: QuestType.Horror,
    level: QuestLevel.Hard,
    peopleMin: 2,
    peopleMax: 5,
    imgSrc: 'img/content/crypt/crypt-size-s.jpg',
    imgSrcSet: 'img/content/crypt/crypt-size-s@2x.jpg 2x',
    imgWebp:
      'img/content/crypt/crypt-size-s.webp, img/content/crypt/crypt-size-s@2x.webp 2x',
    imgAlt: 'Мужчина в клетке в подземелье.',
  },
  {
    id: '2',
    title: 'Маньяк',
    type: QuestType.Horror,
    level: QuestLevel.Middle,
    peopleMin: 3,
    peopleMax: 6,
    imgSrc: 'img/content/maniac/maniac-size-s.jpg',
    imgSrcSet: 'img/content/maniac/maniac-size-s@2x.jpg 2x',
    imgWebp:
      'img/content/maniac/maniac-size-s.webp, img/content/maniac/maniac-size-s@2x.webp 2x',
    imgAlt: 'Мужчина в маске в тёмном переходе.',
  },
  {
    id: '3',
    title: 'Ритуал',
    type: QuestType.Mystic,
    level: QuestLevel.Easy,
    peopleMin: 3,
    peopleMax: 5,
    imgSrc: 'img/content/ritual/ritual-size-s.jpg',
    imgSrcSet: 'img/content/ritual/ritual-size-s@2x.jpg 2x',
    imgWebp:
      'img/content/ritual/ritual-size-s.webp, img/content/ritual/ritual-size-s@2x.webp 2x',
    imgAlt: 'Череп и горящая свеча в тёмном помещении.',
  },
];

export { quests };
