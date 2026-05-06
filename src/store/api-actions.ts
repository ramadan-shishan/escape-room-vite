import { createAsyncThunk } from '@reduxjs/toolkit';
import { APIRoute } from '../const/api';
import type { Quest } from '../types/quest';
import { QuestLevel, QuestType, type QuestLevelValue, type QuestTypeValue } from '../types/quest';
import type { AppDispatch, State, ThunkExtraArgument } from './index';

type ThunkConfig = {
  dispatch: AppDispatch;
  state: State;
  extra: ThunkExtraArgument;
};

type QuestDTO = {
  id: string;
  title: string;
  description: string;
  previewImg: string;
  previewImgWebp: string;
  coverImg: string;
  coverImgWebp: string;
  type: QuestTypeValue;
  level: QuestLevelValue;
  peopleMinMax: [number, number];
};

type QuestDetails = Quest & {
  description: string;
  coverImg: string;
  coverImgWebp: string;
};

const mapQuestType = (type: string): QuestTypeValue => {
  switch (type) {
    case QuestType.Adventure:
      return QuestType.Adventure;
    case QuestType.Horror:
      return QuestType.Horror;
    case QuestType.Mystic:
      return QuestType.Mystic;
    case QuestType.Detective:
      return QuestType.Detective;
    case QuestType.SciFi:
      return QuestType.SciFi;
    default:
      return QuestType.All;
  }
};

const mapQuestLevel = (level: string): QuestLevelValue => {
  switch (level) {
    case QuestLevel.Easy:
      return QuestLevel.Easy;
    case QuestLevel.Middle:
      return QuestLevel.Middle;
    case QuestLevel.Hard:
      return QuestLevel.Hard;
    default:
      return QuestLevel.Any;
  }
};

const adaptQuestToCard = (quest: QuestDTO): Quest => ({
  id: quest.id,
  title: quest.title,
  type: mapQuestType(quest.type),
  level: mapQuestLevel(quest.level),
  peopleMin: quest.peopleMinMax[0],
  peopleMax: quest.peopleMinMax[1],
  imgSrc: quest.previewImg,
  imgSrcSet: `${quest.previewImg} 2x`,
  imgWebp: `${quest.previewImgWebp}, ${quest.previewImgWebp} 2x`,
  imgAlt: quest.title,
});

const adaptQuestToDetails = (quest: QuestDTO): QuestDetails => ({
  ...adaptQuestToCard(quest),
  description: quest.description,
  coverImg: quest.coverImg,
  coverImgWebp: quest.coverImgWebp,
});

const fetchQuests = createAsyncThunk<Quest[], undefined, ThunkConfig>(
  'quest/fetchQuests',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<QuestDTO[]>(APIRoute.Quests);
    return data.map(adaptQuestToCard);
  },
);

const fetchQuestById = createAsyncThunk<QuestDetails, string, ThunkConfig>(
  'quest/fetchQuestById',
  async (questId, { extra: api }) => {
    const route = APIRoute.Quest.replace(':questId', questId);
    const { data } = await api.get<QuestDTO>(route);
    return adaptQuestToDetails(data);
  },
);

export { fetchQuests, fetchQuestById, type QuestDetails };
