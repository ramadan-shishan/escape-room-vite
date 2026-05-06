import { createAsyncThunk } from '@reduxjs/toolkit';
import { APIRoute } from '../const/api';
import type { Quest } from '../types/quest';
import {
  QuestLevel,
  QuestType,
  type QuestLevelValue,
  type QuestTypeValue,
} from '../types/quest';
import type { BookingPlace } from '../types/booking';
import type { ReservationDate, ReservedQuest } from '../types/reservation';
import { dropToken, saveToken } from '../services/token';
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

type BookingTimeSlotDTO = {
  time: string;
  isAvailable: boolean;
};

type BookingPlaceDTO = {
  id: string;
  location: {
    address: string;
    coords: [number, number];
  };
  slots: {
    today: BookingTimeSlotDTO[];
    tomorrow: BookingTimeSlotDTO[];
  };
};

type BookingDate = 'today' | 'tomorrow';

type CreateQuestBookingPayload = {
  questId: string;
  placeId: string;
  date: BookingDate;
  time: string;
  contactPerson: string;
  phone: string;
  withChildren: boolean;
  peopleCount: number;
};

type AuthData = {
  email: string;
  token: string;
};

type LoginData = {
  email: string;
  password: string;
};

type ReservationDTO = {
  id: string;
  date: ReservationDate;
  time: string;
  peopleCount: number;
  location: {
    address: string;
    coords: [number, number];
  };
  quest: QuestDTO;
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

const adaptBookingPlace = (place: BookingPlaceDTO): BookingPlace => ({
  id: place.id,
  address: place.location.address,
  coords: place.location.coords,
  slots: {
    today: place.slots.today,
    tomorrow: place.slots.tomorrow,
  },
});

const adaptReservationToReservedQuest = (
  reservation: ReservationDTO,
): ReservedQuest => ({
  ...adaptQuestToCard(reservation.quest),
  reservationId: reservation.id,
  reservationDate: reservation.date,
  reservationTime: reservation.time,
  reservationAddress: reservation.location.address,
  peopleCount: reservation.peopleCount,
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

const fetchQuestBookingById = createAsyncThunk<
  BookingPlace[],
  string,
  ThunkConfig
>('booking/fetchQuestBookingById', async (questId, { extra: api }) => {
  const route = APIRoute.QuestBooking.replace(':questId', questId);
  const { data } = await api.get<BookingPlaceDTO[]>(route);
  return data.map(adaptBookingPlace);
});

const createQuestBooking = createAsyncThunk<
  void,
  CreateQuestBookingPayload,
  ThunkConfig
>('booking/createQuestBooking', async (payload, { extra: api }) => {
  const route = APIRoute.QuestBooking.replace(':questId', payload.questId);
  await api.post(route, {
    placeId: payload.placeId,
    date: payload.date,
    time: payload.time,
    contactPerson: payload.contactPerson,
    phone: payload.phone,
    withChildren: payload.withChildren,
    peopleCount: payload.peopleCount,
  });
});

const fetchReservations = createAsyncThunk<
  ReservedQuest[],
  undefined,
  ThunkConfig
>('reservation/fetchReservations', async (_arg, { extra: api }) => {
  const { data } = await api.get<ReservationDTO[]>(APIRoute.Reservation);
  return data.map(adaptReservationToReservedQuest);
});

const cancelReservation = createAsyncThunk<void, string, ThunkConfig>(
  'reservation/cancelReservation',
  async (reservationId, { extra: api }) => {
    const route = APIRoute.CancelReservation.replace(
      ':reservationId',
      reservationId,
    );
    await api.delete(route);
  },
);

const checkAuth = createAsyncThunk<void, undefined, ThunkConfig>(
  'user/checkAuth',
  async (_arg, { extra: api }) => {
    try {
      const { data } = await api.get<AuthData>(APIRoute.Login);
      saveToken(data.token);
    } catch (error) {
      dropToken();
      throw error;
    }
  },
);

const loginAction = createAsyncThunk<void, LoginData, ThunkConfig>(
  'user/login',
  async ({ email, password }, { extra: api }) => {
    const { data } = await api.post<AuthData>(APIRoute.Login, {
      email,
      password,
    });
    saveToken(data.token);
  },
);

const logoutAction = createAsyncThunk<void, undefined, ThunkConfig>(
  'user/logout',
  async (_arg, { extra: api }) => {
    try {
      await api.delete(APIRoute.Logout);
    } finally {
      dropToken();
    }
  },
);

export {
  fetchQuests,
  fetchQuestById,
  fetchQuestBookingById,
  createQuestBooking,
  fetchReservations,
  cancelReservation,
  checkAuth,
  loginAction,
  logoutAction,
  type QuestDetails,
  type BookingDate,
};
