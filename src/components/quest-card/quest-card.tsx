import { Link, generatePath } from 'react-router-dom';
import { AppRoute } from '../../const';

type QuestCardProps = {
  id: string;
  title: string;
  levelLabel: string;
  peopleMin: number;
  peopleMax: number;
  peopleCount?: number;
  imgSrc: string;
  imgSrcSet: string;
  imgWebp: string;
  imgAlt: string;
  bookingInfo?: string;
  showCancelButton?: boolean;
  reservationId?: string;
  onCancelClick?: (reservationId: string) => void;
};

const QuestCard = ({
  id,
  title,
  levelLabel,
  peopleMin,
  peopleMax,
  peopleCount,
  imgSrc,
  imgSrcSet,
  imgWebp,
  imgAlt,
  bookingInfo,
  showCancelButton,
  reservationId,
  onCancelClick,
}: QuestCardProps): React.ReactElement => {
  const questPath = generatePath(AppRoute.Quest, { id });
  const handleCancelButtonClick = (): void => {
    if (!onCancelClick || !reservationId) {
      return;
    }

    onCancelClick(reservationId);
  };

  return (
    <div className="quest-card">
      <div className="quest-card__img">
        <picture>
          <source type="image/webp" srcSet={imgWebp} />
          <img
            src={imgSrc}
            srcSet={imgSrcSet}
            width="344"
            height="232"
            alt={imgAlt}
          />
        </picture>
      </div>
      <div className="quest-card__content">
        <div className="quest-card__info-wrapper">
          <Link className="quest-card__link" to={questPath}>
            {title}
          </Link>
          {bookingInfo && (
            <span className="quest-card__info">{bookingInfo}</span>
          )}
        </div>
        <ul className="tags quest-card__tags">
          <li className="tags__item">
            <svg width="11" height="14" aria-hidden="true">
              <use xlinkHref="#icon-person"></use>
            </svg>
            {typeof peopleCount === 'number'
              ? `${peopleCount}\u00A0чел`
              : `${peopleMin}\u2013${peopleMax}\u00A0чел`}
          </li>
          <li className="tags__item">
            <svg width="14" height="14" aria-hidden="true">
              <use xlinkHref="#icon-level"></use>
            </svg>
            {levelLabel}
          </li>
        </ul>
        {showCancelButton && (
          <button
            className="btn btn--accent btn--secondary quest-card__btn"
            type="button"
            onClick={handleCancelButtonClick}
          >
            Отменить
          </button>
        )}
      </div>
    </div>
  );
};

export default QuestCard;
