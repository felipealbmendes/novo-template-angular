import { createAction, props } from '@ngrx/store';
import { UserProfile } from './auth.reducer';

const SOURCE = '[Auth]';

export const login = createAction(`${SOURCE} Login`);

export const handleCallback = createAction(
  `${SOURCE} Handle Callback`,
  props<{ code: string; state: string }>()
);

export const handleCallbackSuccess = createAction(`${SOURCE} Handle Callback Success`);

export const handleCallbackFailure = createAction(
  `${SOURCE} Handle Callback Failure`,
  props<{ error: string }>()
);

export const loadUser = createAction(`${SOURCE} Load User`);

export const loadUserSuccess = createAction(
  `${SOURCE} Load User Success`,
  props<{ user: UserProfile }>()
);

export const loadUserFailure = createAction(
  `${SOURCE} Load User Failure`,
  props<{ error: string }>()
);

export const logout = createAction(`${SOURCE} Logout`);

export const logoutSuccess = createAction(`${SOURCE} Logout Success`);
