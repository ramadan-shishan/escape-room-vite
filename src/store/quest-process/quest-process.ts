import { createSlice } from '@reduxjs/toolkit';
import type { Quest } from '../../types/quest';
import { fetchQuestById, fetchQuests, type QuestDetails } from '../api-actions';

type QuestProcessState = {
  quests: Quest[];
  currentQuest: QuestDetails | null;
  isQuestsDataLoading: boolean;
  hasQuestsDataError: boolean;
  isCurrentQuestDataLoading: boolean;
  hasCurrentQuestDataError: boolean;
};

const initialState: QuestProcessState = {
  quests: [],
  currentQuest: null,
  isQuestsDataLoading: false,
  hasQuestsDataError: false,
  isCurrentQuestDataLoading: false,
  hasCurrentQuestDataError: false,
};

const questProcessSlice = createSlice({
  name: 'questProcess',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchQuests.pending, (state) => {
        state.isQuestsDataLoading = true;
        state.hasQuestsDataError = false;
      })
      .addCase(fetchQuests.fulfilled, (state, action) => {
        state.quests = action.payload;
        state.isQuestsDataLoading = false;
      })
      .addCase(fetchQuests.rejected, (state) => {
        state.isQuestsDataLoading = false;
        state.hasQuestsDataError = true;
      })
      .addCase(fetchQuestById.pending, (state) => {
        state.isCurrentQuestDataLoading = true;
        state.hasCurrentQuestDataError = false;
      })
      .addCase(fetchQuestById.fulfilled, (state, action) => {
        state.currentQuest = action.payload;
        state.isCurrentQuestDataLoading = false;
      })
      .addCase(fetchQuestById.rejected, (state) => {
        state.isCurrentQuestDataLoading = false;
        state.hasCurrentQuestDataError = true;
      });
  },
});

export const questProcessReducer = questProcessSlice.reducer;
