import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';

type UserProcessState = {
  authorizationStatus: AuthorizationStatus;
};

const initialState: UserProcessState = {
  authorizationStatus: AuthorizationStatus.Unknown,
};

const userProcessSlice = createSlice({
  name: 'userProcess',
  initialState,
  reducers: {
    setUserAuthorizationStatus: (
      state,
      action: PayloadAction<AuthorizationStatus>
    ) => {
      state.authorizationStatus = action.payload;
    },
  }
});

export const { setUserAuthorizationStatus } = userProcessSlice.actions;
export const userProcessReducer = userProcessSlice.reducer;
