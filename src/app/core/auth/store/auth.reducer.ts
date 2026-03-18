import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';

export const AUTH_STATE_KEY = 'auth';

export interface UserProfile {
  sub: string;
  name: string;
  email: string;
  [key: string]: unknown;
}

export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'error';

export interface AuthState {
  user: UserProfile | null;
  status: AuthStatus;
  error: string | null;
}

export const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
};

export const authReducer = createReducer(
  initialState,

  on(AuthActions.login, (state) => ({ ...state, status: 'loading' as AuthStatus })),

  on(AuthActions.handleCallback, (state) => ({ ...state, status: 'loading' as AuthStatus, error: null })),

  on(AuthActions.handleCallbackFailure, (state, { error }) => ({
    ...state,
    status: 'error' as AuthStatus,
    error,
  })),

  on(AuthActions.loadUser, (state) => ({ ...state, status: 'loading' as AuthStatus })),

  on(AuthActions.loadUserSuccess, (state, { user }) => ({
    ...state,
    user,
    status: 'authenticated' as AuthStatus,
    error: null,
  })),

  on(AuthActions.loadUserFailure, (state, { error }) => ({
    ...state,
    user: null,
    status: 'unauthenticated' as AuthStatus,
    error,
  })),

  on(AuthActions.logoutSuccess, () => ({ ...initialState, status: 'unauthenticated' as AuthStatus }))
);
