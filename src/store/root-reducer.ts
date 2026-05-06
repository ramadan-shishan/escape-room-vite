import { combineReducers } from '@reduxjs/toolkit';
import { questProcessReducer } from './quest-process/quest-process';
import { userProcessReducer } from './user-process/user-process';

export const rootReducer = combineReducers({
  userProcess: userProcessReducer,
  questProcess: questProcessReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
