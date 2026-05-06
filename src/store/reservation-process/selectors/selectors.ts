import type { ReservedQuest } from '../../../types/reservation';
import type { RootState } from '../../root-reducer';

const getReservations = (state: RootState): ReservedQuest[] =>
  state.reservationProcess.reservations;

const getReservationsLoadingStatus = (state: RootState): boolean =>
  state.reservationProcess.isReservationsLoading;

const getHasReservationsErrorStatus = (state: RootState): boolean =>
  state.reservationProcess.hasReservationsError;

const getReservationCancelLoadingStatus = (state: RootState): boolean =>
  state.reservationProcess.isReservationCancelLoading;

export {
  getReservations,
  getReservationsLoadingStatus,
  getHasReservationsErrorStatus,
  getReservationCancelLoadingStatus,
};
