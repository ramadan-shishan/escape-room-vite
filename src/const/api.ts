const BACKEND_URL = 'https://grading.design.htmlacademy.pro/v1/escape-room';
const REQUEST_TIMEOUT = 5000;
const TOKEN_KEY_NAME = 'escape-room-token';
const AUTH_TOKEN_HEADER = 'X-Token';

const APIRoute = {
  Quests: '/quest',
  Quest: '/quest/:questId',
  QuestBooking: '/quest/:questId/booking',
  Login: '/login',
  Logout: '/logout',
  Reservation: '/reservation',
  CancelReservation: '/reservation/:reservationId',
} as const;

export { BACKEND_URL, REQUEST_TIMEOUT, APIRoute };
export { TOKEN_KEY_NAME, AUTH_TOKEN_HEADER };
