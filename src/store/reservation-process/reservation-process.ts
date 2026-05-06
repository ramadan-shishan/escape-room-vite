import { createSlice } from '@reduxjs/toolkit';
import type { ReservedQuest } from '../../types/reservation';
import { cancelReservation, fetchReservations } from '../api-actions';

type ReservationProcessState = {
  reservations: ReservedQuest[];
  isReservationsLoading: boolean;
  hasReservationsError: boolean;
  isReservationCancelLoading: boolean;
};

const initialState: ReservationProcessState = {
  reservations: [],
  isReservationsLoading: false,
  hasReservationsError: false,
  isReservationCancelLoading: false,
};

const reservationProcessSlice = createSlice({
  name: 'reservationProcess',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchReservations.pending, (state) => {
        state.isReservationsLoading = true;
        state.hasReservationsError = false;
      })
      .addCase(fetchReservations.fulfilled, (state, action) => {
        state.reservations = action.payload;
        state.isReservationsLoading = false;
      })
      .addCase(fetchReservations.rejected, (state) => {
        state.isReservationsLoading = false;
        state.hasReservationsError = true;
      })
      .addCase(cancelReservation.pending, (state) => {
        state.isReservationCancelLoading = true;
      })
      .addCase(cancelReservation.fulfilled, (state, action) => {
        state.reservations = state.reservations.filter(
          (reservation) => reservation.reservationId !== action.meta.arg,
        );
        state.isReservationCancelLoading = false;
      })
      .addCase(cancelReservation.rejected, (state) => {
        state.isReservationCancelLoading = false;
      });
  },
});

export const reservationProcessReducer = reservationProcessSlice.reducer;
