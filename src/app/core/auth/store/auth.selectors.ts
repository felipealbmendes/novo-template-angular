import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AUTH_STATE_KEY, AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>(AUTH_STATE_KEY);

export const selectUser = createSelector(selectAuthState, (state) => state.user);

export const selectAuthStatus = createSelector(selectAuthState, (state) => state.status);

export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (state) => state.status === 'authenticated'
);
