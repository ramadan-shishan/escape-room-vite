import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BookedQuestsGrid from '../../components/booked-quests-grid/booked-quests-grid';
import PageDecor from '../../components/page-decor/page-decor';
import type { AppDispatch } from '../../store';
import {
  cancelReservation,
  fetchReservations,
} from '../../store/api-actions';
import {
  getHasReservationsErrorStatus,
  getReservationCancelLoadingStatus,
  getReservations,
  getReservationsLoadingStatus,
} from '../../store/reservation-process/selectors/selectors';

const MyQuestsPage = (): React.ReactElement => {
  const dispatch = useDispatch<AppDispatch>();
  const reservations = useSelector(getReservations);
  const isReservationsLoading = useSelector(getReservationsLoadingStatus);
  const hasReservationsError = useSelector(getHasReservationsErrorStatus);
  const isReservationCancelLoading = useSelector(getReservationCancelLoadingStatus);

  useEffect(() => {
    void dispatch(fetchReservations());
  }, [dispatch]);

  const handleCancelReservationClick = (reservationId: string): void => {
    void dispatch(cancelReservation(reservationId));
  };

  return (
    <main className="page-content decorated-page">
      <PageDecor
        webpSrcSet="img/content/maniac/maniac-bg-size-m.webp, img/content/maniac/maniac-bg-size-m@2x.webp 2x"
        imageSrc="img/content/maniac/maniac-bg-size-m.jpg"
        imageSrcSet="img/content/maniac/maniac-bg-size-m@2x.jpg 2x"
        width={1366}
        height={1959}
      />
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="title title--size-m page-content__title">
            Мои бронирования
          </h1>
        </div>
        {isReservationsLoading && (
          <p className="page-content__empty">Загрузка бронирований...</p>
        )}
        {hasReservationsError && (
          <p className="page-content__empty">
            Не удалось загрузить бронирования. Попробуйте обновить страницу.
          </p>
        )}
        {isReservationCancelLoading && (
          <p className="page-content__empty">Отмена бронирования...</p>
        )}
        {!isReservationsLoading && !hasReservationsError && reservations.length === 0 && (
          <p className="page-content__empty">У вас пока нет бронирований.</p>
        )}
        {!isReservationsLoading && !hasReservationsError && reservations.length > 0 && (
          <BookedQuestsGrid
            bookedQuestCards={reservations}
            onCancelClick={handleCancelReservationClick}
          />
        )}
      </div>
    </main>
  );
};

export default MyQuestsPage;
