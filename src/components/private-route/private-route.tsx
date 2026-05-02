import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';

type PrivateRouteProps = {
  authorizationStatus: AuthorizationStatus;
  children: React.ReactElement;
};

const PrivateRoute = ({
  authorizationStatus,
  children,
}: PrivateRouteProps): React.ReactElement => {
  const location = useLocation();

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <p>Loading...</p>;
  }

  return authorizationStatus === AuthorizationStatus.Auth ? (
    children
  ) : (
    <Navigate to={AppRoute.Login} state={{ from: location }} replace />
  );
};

export default PrivateRoute;
