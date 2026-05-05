import { Route, Routes, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppRoute, AuthorizationStatus } from '../const';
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
import { getAuthorizationStatus } from '../store/user-process/selectors/selectors';

type AppRoutesProps = {
  authorizationStatus: AuthorizationStatus;
};

export const AppRoutes = ({
  authorizationStatus,
}: AppRoutesProps): React.ReactElement => (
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

const App = (): React.ReactElement => {
  const authorizationStatus = useSelector(getAuthorizationStatus);

  return (
    <>
      <Header authorizationStatus={authorizationStatus} />
      <AppRoutes authorizationStatus={authorizationStatus} />
      <Footer />
    </>
  );
};

export default App;
