import { createSlice } from '@reduxjs/toolkit';
import type { BookingPlace } from '../../types/booking';
import { fetchQuestBookingById } from '../api-actions';

type BookingProcessState = {
  places: BookingPlace[];
  isBookingDataLoading: boolean;
  hasBookingDataError: boolean;
};

const initialState: BookingProcessState = {
  places: [],
  isBookingDataLoading: false,
  hasBookingDataError: false,
};

const bookingProcessSlice = createSlice({
  name: 'bookingProcess',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchQuestBookingById.pending, (state) => {
        state.isBookingDataLoading = true;
        state.hasBookingDataError = false;
      })
      .addCase(fetchQuestBookingById.fulfilled, (state, action) => {
        state.places = action.payload;
        state.isBookingDataLoading = false;
      })
      .addCase(fetchQuestBookingById.rejected, (state) => {
        state.isBookingDataLoading = false;
        state.hasBookingDataError = true;
      });
  },
});

export const bookingProcessReducer = bookingProcessSlice.reducer;
