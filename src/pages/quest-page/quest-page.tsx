import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, generatePath, useParams } from 'react-router-dom';
import { AppRoute } from '../../const';
import PageDecor from '../../components/page-decor/page-decor';
import type { AppDispatch } from '../../store';
import { fetchQuestById } from '../../store/api-actions';
import {
  getCurrentQuest,
  getCurrentQuestDataLoadingStatus,
  getHasCurrentQuestDataErrorStatus,
} from '../../store/quest-process/selectors/selectors';
import { QuestLevelLabel, QuestTypeLabel } from '../../types/quest';

const QuestPage = (): React.ReactElement => {
  const { id = '' } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const currentQuest = useSelector(getCurrentQuest);
  const isCurrentQuestDataLoading = useSelector(getCurrentQuestDataLoadingStatus);
  const hasCurrentQuestDataError = useSelector(getHasCurrentQuestDataErrorStatus);

  useEffect(() => {
    if (id) {
      void dispatch(fetchQuestById(id));
    }
  }, [dispatch, id]);

  if (isCurrentQuestDataLoading) {
    return (
      <main className="decorated-page quest-page">
        <div className="container container--size-l">
          <p className="page-content__empty">Загрузка квеста...</p>
        </div>
      </main>
    );
  }

  if (hasCurrentQuestDataError || !currentQuest) {
    return (
      <main className="decorated-page quest-page">
        <div className="container container--size-l">
          <p className="page-content__empty">
            Не удалось загрузить квест. Попробуйте обновить страницу.
          </p>
        </div>
      </main>
    );
  }

  const bookingPath = generatePath(AppRoute.Booking, { id: currentQuest.id });
  const questTypeLabel = QuestTypeLabel[currentQuest.type];
  const questLevelLabel = QuestLevelLabel[currentQuest.level];

  return (
    <main className="decorated-page quest-page">
      <PageDecor
        webpSrcSet={`${currentQuest.coverImgWebp}, ${currentQuest.coverImgWebp} 2x`}
        imageSrc={currentQuest.coverImg}
        imageSrcSet={`${currentQuest.coverImg} 2x`}
        width={1366}
        height={768}
      />
      <div className="container container--size-l">
        <div className="quest-page__content">
          <h1 className="title title--size-l title--uppercase quest-page__title">
            {currentQuest.title}
          </h1>
          <p className="subtitle quest-page__subtitle">
            <span className="visually-hidden">Жанр:</span>
            {questTypeLabel}
          </p>
          <ul className="tags tags--size-l quest-page__tags">
            <li className="tags__item">
              <svg width="11" height="14" aria-hidden="true">
                <use xlinkHref="#icon-person"></use>
              </svg>
              {currentQuest.peopleMin}&ndash;{currentQuest.peopleMax}&nbsp;чел
            </li>
            <li className="tags__item">
              <svg width="14" height="14" aria-hidden="true">
                <use xlinkHref="#icon-level"></use>
              </svg>
              {questLevelLabel}
            </li>
          </ul>
          <p className="quest-page__description">{currentQuest.description}</p>
          <Link
            className="btn btn--accent btn--cta quest-page__btn"
            to={bookingPath}
          >
            Забронировать
          </Link>
        </div>
      </div>
    </main>
  );
};

export default QuestPage;
