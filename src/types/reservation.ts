import type { Quest } from './quest';

type ReservationDate = 'today' | 'tomorrow';

type ReservedQuest = Quest & {
  reservationId: string;
  reservationDate: ReservationDate;
  reservationTime: string;
  reservationAddress: string;
  peopleCount: number;
};

export { type ReservedQuest, type ReservationDate };
