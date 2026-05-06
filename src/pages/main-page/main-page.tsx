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
                <li className="filter__item">
                  <input
                    type="radio"
                    name="type"
                    id="all"
                    value={QuestType.All}
                    checked={selectedType === QuestType.All}
                    onChange={handleTypeChange}
                  />
                  <label className="filter__label" htmlFor="all">
                    <svg
                      className="filter__icon"
                      width="26"
                      height="30"
                      aria-hidden="true"
                    >
                      <use xlinkHref="#icon-all-quests"></use>
                    </svg>
                    <span className="filter__label-text">Все квесты</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="type"
                    id="adventure"
                    value={QuestType.Adventure}
                    checked={selectedType === QuestType.Adventure}
                    onChange={handleTypeChange}
                  />
                  <label className="filter__label" htmlFor="adventure">
                    <svg
                      className="filter__icon"
                      width="36"
                      height="30"
                      aria-hidden="true"
                    >
                      <use xlinkHref="#icon-adventure"></use>
                    </svg>
                    <span className="filter__label-text">Приключения</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="type"
                    id="horror"
                    value={QuestType.Horror}
                    checked={selectedType === QuestType.Horror}
                    onChange={handleTypeChange}
                  />
                  <label className="filter__label" htmlFor="horror">
                    <svg
                      className="filter__icon"
                      width="30"
                      height="30"
                      aria-hidden="true"
                    >
                      <use xlinkHref="#icon-horror"></use>
                    </svg>
                    <span className="filter__label-text">Ужасы</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="type"
                    id="mystic"
                    value={QuestType.Mystic}
                    checked={selectedType === QuestType.Mystic}
                    onChange={handleTypeChange}
                  />
                  <label className="filter__label" htmlFor="mystic">
                    <svg
                      className="filter__icon"
                      width="30"
                      height="30"
                      aria-hidden="true"
                    >
                      <use xlinkHref="#icon-mystic"></use>
                    </svg>
                    <span className="filter__label-text">Мистика</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="type"
                    id="detective"
                    value={QuestType.Detective}
                    checked={selectedType === QuestType.Detective}
                    onChange={handleTypeChange}
                  />
                  <label className="filter__label" htmlFor="detective">
                    <svg
                      className="filter__icon"
                      width="40"
                      height="30"
                      aria-hidden="true"
                    >
                      <use xlinkHref="#icon-detective"></use>
                    </svg>
                    <span className="filter__label-text">Детектив</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="type"
                    id="sciFi"
                    value={QuestType.SciFi}
                    checked={selectedType === QuestType.SciFi}
                    onChange={handleTypeChange}
                  />
                  <label className="filter__label" htmlFor="sciFi">
                    <svg
                      className="filter__icon"
                      width="28"
                      height="30"
                      aria-hidden="true"
                    >
                      <use xlinkHref="#icon-sci-fi"></use>
                    </svg>
                    <span className="filter__label-text">Sci-fi</span>
                  </label>
                </li>
              </ul>
            </fieldset>
            <fieldset className="filter__section">
              <legend className="visually-hidden">Сложность</legend>
              <ul className="filter__list">
                <li className="filter__item">
                  <input
                    type="radio"
                    name="level"
                    id="any"
                    value={QuestLevel.Any}
                    checked={selectedLevel === QuestLevel.Any}
                    onChange={handleLevelChange}
                  />
                  <label className="filter__label" htmlFor="any">
                    <span className="filter__label-text">Любой</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="level"
                    id="easy"
                    value={QuestLevel.Easy}
                    checked={selectedLevel === QuestLevel.Easy}
                    onChange={handleLevelChange}
                  />
                  <label className="filter__label" htmlFor="easy">
                    <span className="filter__label-text">Лёгкий</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="level"
                    id="middle"
                    value={QuestLevel.Middle}
                    checked={selectedLevel === QuestLevel.Middle}
                    onChange={handleLevelChange}
                  />
                  <label className="filter__label" htmlFor="middle">
                    <span className="filter__label-text">Средний</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input
                    type="radio"
                    name="level"
                    id="hard"
                    value={QuestLevel.Hard}
                    checked={selectedLevel === QuestLevel.Hard}
                    onChange={handleLevelChange}
                  />
                  <label className="filter__label" htmlFor="hard">
                    <span className="filter__label-text">Сложный</span>
                  </label>
                </li>
              </ul>
            </fieldset>
          </form>
        </div>
        <h2 className="title visually-hidden">Выберите квест</h2>
        <div className="cards-grid">
          {filteredQuests.map((quest) => {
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
          })}
        </div>
      </div>
    </main>
  );
};

export default MainPage;
