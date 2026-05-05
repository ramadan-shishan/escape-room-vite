import { combineReducers } from '@reduxjs/toolkit';
import { userProcessReducer } from './user-process/user-process';

export const rootReducer = combineReducers({
  userProcess: userProcessReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
