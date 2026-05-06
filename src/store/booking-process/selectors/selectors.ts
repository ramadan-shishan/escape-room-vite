import type { BookingPlace } from '../../../types/booking';
import type { RootState } from '../../root-reducer';

const getBookingPlaces = (state: RootState): BookingPlace[] =>
  state.bookingProcess.places;

const getBookingDataLoadingStatus = (state: RootState): boolean =>
  state.bookingProcess.isBookingDataLoading;

const getHasBookingDataErrorStatus = (state: RootState): boolean =>
  state.bookingProcess.hasBookingDataError;

export {
  getBookingPlaces,
  getBookingDataLoadingStatus,
  getHasBookingDataErrorStatus,
};
