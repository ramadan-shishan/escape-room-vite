import {
  QuestLevel,
  QuestType,
  type QuestLevelValue,
  type QuestTypeValue,
} from '../types/quest';

type QuestCardData = {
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

type BookedQuestData = QuestCardData & {
  bookingId: string;
  bookingInfo: string;
};

const quests: QuestCardData[] = [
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

const bookedQuests: BookedQuestData[] = [
  {
    bookingId: 'booking-1',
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
    bookingInfo: 'сегодня, 17:00. наб. реки Карповки 5, лит П',
  },
  {
    bookingId: 'booking-2',
    id: '4',
    title: 'Тайны старого особняка',
    type: QuestType.Adventure,
    level: QuestLevel.Easy,
    peopleMin: 2,
    peopleMax: 3,
    imgSrc: 'img/content/palace/palace-size-s.jpg',
    imgSrcSet: 'img/content/palace/palace-size-s@2x.jpg 2x',
    imgWebp:
      'img/content/palace/palace-size-s.webp, img/content/palace/palace-size-s@2x.webp 2x',
    imgAlt: 'Замок на возвышенности.',
    bookingInfo: 'завтра, 17:00. наб. реки Карповки 5, лит П',
  },
  {
    bookingId: 'booking-3',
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
    bookingInfo: 'завтра, 20:00. наб. реки Карповки 5, лит П',
  },
];

export { quests, bookedQuests, type QuestCardData, type BookedQuestData };
