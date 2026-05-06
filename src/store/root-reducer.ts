import { combineReducers } from '@reduxjs/toolkit';
import { bookingProcessReducer } from './booking-process/booking-process';
import { questProcessReducer } from './quest-process/quest-process';
import { reservationProcessReducer } from './reservation-process/reservation-process';
import { userProcessReducer } from './user-process/user-process';

export const rootReducer = combineReducers({
  userProcess: userProcessReducer,
  questProcess: questProcessReducer,
  bookingProcess: bookingProcessReducer,
  reservationProcess: reservationProcessReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
