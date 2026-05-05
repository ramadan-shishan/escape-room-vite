import { AuthorizationStatus } from '../../../const';
import { RootState } from '../../root-reducer';

export const getAuthorizationStatus = (
  state: RootState
): AuthorizationStatus => state.userProcess.authorizationStatus;
