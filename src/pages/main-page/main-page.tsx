import { ChangeEvent, useState } from 'react';
import { Link, generatePath } from 'react-router-dom';
import { AppRoute } from '../../const';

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

type QuestTypeOption = {
  id: string;
  value: QuestTypeValue;
  label: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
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

type QuestLevelOption = {
  id: string;
  value: QuestLevelValue;
  label: string;
};

const questLevelOptions: QuestLevelOption[] = [
  { id: 'any', value: QuestLevel.Any, label: 'Любой' },
  { id: 'easy', value: QuestLevel.Easy, label: 'Лёгкий' },
  { id: 'middle', value: QuestLevel.Middle, label: 'Средний' },
  { id: 'hard', value: QuestLevel.Hard, label: 'Сложный' },
];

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

const MainPage = (): React.ReactElement => {
  const [selectedType, setSelectedType] = useState<QuestTypeValue>(
    QuestType.All,
  );
  const [selectedLevel, setSelectedLevel] = useState<QuestLevelValue>(
    QuestLevel.Any,
  );

  const handleTypeChange = (evt: ChangeEvent<HTMLInputElement>): void => {
    setSelectedType(evt.target.value as QuestTypeValue);
  };

  const handleLevelChange = (evt: ChangeEvent<HTMLInputElement>): void => {
    setSelectedLevel(evt.target.value as QuestLevelValue);
  };

  const filteredQuests = quests.filter((quest) => {
    const byType =
      selectedType === QuestType.All || quest.type === selectedType;
    const byLevel =
      selectedLevel === QuestLevel.Any || quest.level === selectedLevel;
    return byType && byLevel;
  });

  return (
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle page-content__subtitle">
            квесты в Санкт-Петербурге
          </h1>
          <h2 className="title title--size-m page-content__title">
            Выберите тематику
          </h2>
        </div>
        <div className="page-content__item">
          <form className="filter" action="#" method="get">
            <fieldset className="filter__section">
              <legend className="visually-hidden">Тематика</legend>
              <ul className="filter__list">
                {questTypeOptions.map((option) => (
                  <li className="filter__item" key={option.id}>
                    <input
                      type="radio"
                      name="type"
                      id={option.id}
                      value={option.value}
                      checked={selectedType === option.value}
                      onChange={handleTypeChange}
                    />
                    <label className="filter__label" htmlFor={option.id}>
                      <svg
                        className="filter__icon"
                        width={option.iconWidth}
                        height={option.iconHeight}
                        aria-hidden="true"
                      >
                        <use xlinkHref={option.icon}></use>
                      </svg>
                      <span className="filter__label-text">{option.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
            <fieldset className="filter__section">
              <legend className="visually-hidden">Сложность</legend>
              <ul className="filter__list">
                {questLevelOptions.map((option) => (
                  <li className="filter__item" key={option.id}>
                    <input
                      type="radio"
                      name="level"
                      id={option.id}
                      value={option.value}
                      checked={selectedLevel === option.value}
                      onChange={handleLevelChange}
                    />
                    <label className="filter__label" htmlFor={option.id}>
                      <span className="filter__label-text">{option.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          </form>
        </div>
        <h2 className="title visually-hidden">Выберите квест</h2>
        <div className="cards-grid">
          {filteredQuests.length === 0 ? (
            <p className="page-content__empty">
              По вашему запросу квестов не найдено.
            </p>
          ) : (
            filteredQuests.map((quest) => {
              const questPath = generatePath(AppRoute.Quest, { id: quest.id });

              return (
                <div className="quest-card" key={quest.id}>
                  <div className="quest-card__img">
                    <picture>
                      <source type="image/webp" srcSet={quest.imgWebp} />
                      <img
                        src={quest.imgSrc}
                        srcSet={quest.imgSrcSet}
                        width="344"
                        height="232"
                        alt={quest.imgAlt}
                      />
                    </picture>
                  </div>
                  <div className="quest-card__content">
                    <div className="quest-card__info-wrapper">
                      <Link className="quest-card__link" to={questPath}>
                        {quest.title}
                      </Link>
                    </div>
                    <ul className="tags quest-card__tags">
                      <li className="tags__item">
                        <svg width="11" height="14" aria-hidden="true">
                          <use xlinkHref="#icon-person"></use>
                        </svg>
                        {quest.peopleMin}&ndash;{quest.peopleMax}&nbsp;чел
                      </li>
                      <li className="tags__item">
                        <svg width="14" height="14" aria-hidden="true">
                          <use xlinkHref="#icon-level"></use>
                        </svg>
                        {QuestLevelLabel[quest.level]}
                      </li>
                    </ul>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
};

export default MainPage;
