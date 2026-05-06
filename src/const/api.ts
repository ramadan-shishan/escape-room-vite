const BACKEND_URL = 'https://grading.design.htmlacademy.pro/v1/escape-room';
const REQUEST_TIMEOUT = 5000;

const APIRoute = {
  Quests: '/quests',
  Quest: '/quests/:questId',
  Login: '/login',
  Logout: '/logout',
  Reservation: '/reservation',
  CancelReservation: '/reservation/:reservationId',
} as const;

export { BACKEND_URL, REQUEST_TIMEOUT, APIRoute };
