import type { QuestDetails } from '../../api-actions';
import type { Quest } from '../../../types/quest';
import type { RootState } from '../../root-reducer';

const getQuests = (state: RootState): Quest[] => state.questProcess.quests;

const getQuestsDataLoadingStatus = (state: RootState): boolean =>
  state.questProcess.isQuestsDataLoading;

const getHasQuestsDataErrorStatus = (state: RootState): boolean =>
  state.questProcess.hasQuestsDataError;

const getCurrentQuest = (state: RootState): QuestDetails | null =>
  state.questProcess.currentQuest;

const getCurrentQuestDataLoadingStatus = (state: RootState): boolean =>
  state.questProcess.isCurrentQuestDataLoading;

const getHasCurrentQuestDataErrorStatus = (state: RootState): boolean =>
  state.questProcess.hasCurrentQuestDataError;

export {
  getQuests,
  getQuestsDataLoadingStatus,
  getHasQuestsDataErrorStatus,
  getCurrentQuest,
  getCurrentQuestDataLoadingStatus,
  getHasCurrentQuestDataErrorStatus,
};
