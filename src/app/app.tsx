import { Route, Routes } from 'react-router-dom';
import MainPage from '../pages/main-page/main-page';
import LoginPage from '../pages/login-page/login-page';
import ContactsPage from '../pages/contacts-page/contacts-page';
import QuestPage from '../pages/quest-page/quest-page';
import BookingPage from '../pages/booking-page/booking-page';
import MyQuestsPage from '../pages/my-quests-page/my-quests-page';
import NotFoundPage from '../pages/not-found-page/not-found-page';
import { AppRoute } from '../const';

const App = (): React.ReactElement => (
  <Routes>
    <Route path={AppRoute.Main} element={<MainPage />} />
    <Route path={AppRoute.Login} element={<LoginPage />} />
    <Route path={AppRoute.Contacts} element={<ContactsPage />} />
    <Route path={AppRoute.Quest} element={<QuestPage />} />
    <Route path={AppRoute.Booking} element={<BookingPage />} />
    <Route path={AppRoute.MyQuests} element={<MyQuestsPage />} />
    <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
  </Routes>
);

export default App;
