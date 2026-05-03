import { Route, Routes, Navigate } from 'react-router-dom';
import MainPage from '../pages/main-page/main-page';
import LoginPage from '../pages/login-page/login-page';
import ContactsPage from '../pages/contacts-page/contacts-page';
import QuestPage from '../pages/quest-page/quest-page';
import BookingPage from '../pages/booking-page/booking-page';
import MyQuestsPage from '../pages/my-quests-page/my-quests-page';
import NotFoundPage from '../pages/not-found-page/not-found-page';
import PrivateRoute from '../components/private-route/private-route';
import Footer from '../components/footer/footer';
import Header from '../components/header/header';

import { AppRoute, AuthorizationStatus } from '../const';

const authorizationStatus = AuthorizationStatus.NoAuth;

export const AppRoutes = (): React.ReactElement => (
  <Routes>
    <Route path={AppRoute.Main} element={<MainPage />} />
    <Route path={AppRoute.Login} element={<LoginPage />} />
    <Route path={AppRoute.Contacts} element={<ContactsPage />} />
    <Route path={AppRoute.Quest} element={<QuestPage />} />
    <Route
      path={AppRoute.Booking}
      element={
        <PrivateRoute authorizationStatus={authorizationStatus}>
          <BookingPage />
        </PrivateRoute>
      }
    />
    <Route
      path={AppRoute.MyQuests}
      element={
        <PrivateRoute authorizationStatus={authorizationStatus}>
          <MyQuestsPage />
        </PrivateRoute>
      }
    />
    <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
    <Route path="*" element={<Navigate to={AppRoute.NotFound} replace />} />
  </Routes>
);

const App = (): React.ReactElement => (
  <>
    <Header authorizationStatus={authorizationStatus} />
    <AppRoutes />
    <Footer />
  </>
);

export default App;
