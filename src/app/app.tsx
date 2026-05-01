import { Route, Routes } from 'react-router-dom';
import MainPage from '../pages/main-page/main-page';
import LoginPage from '../pages/login-page/login-page';
import ContactsPage from '../pages/contacts-page/contacts-page';
import QuestPage from '../pages/quest-page/quest-page';
import BookingPage from '../pages/booking-page/booking-page';
import MyQuestsPage from '../pages/my-quests-page/my-quests-page';
import NotFoundPage from '../pages/not-found-page/not-found-page';

const App = (): React.ReactElement => (
  <Routes>
    <Route path="/" element={<MainPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/contacts" element={<ContactsPage />} />
    <Route path="/quest/:id" element={<QuestPage />} />
    <Route path="/quest/:id/booking" element={<BookingPage />} />
    <Route path="/my-quests" element={<MyQuestsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
