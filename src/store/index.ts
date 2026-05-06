import { configureStore } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import { rootReducer } from './root-reducer';
import { createAPI } from '../services/api';

const api = createAPI();

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      },
    }),
});

export type State = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
export type ThunkExtraArgument = AxiosInstance;
