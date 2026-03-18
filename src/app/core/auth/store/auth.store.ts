import { EnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { AuthEffects } from './auth.effects';
import { AUTH_STATE_KEY, authReducer } from './auth.reducer';

export const authStoreProviders: EnvironmentProviders[] = [
  provideState({ name: AUTH_STATE_KEY, reducer: authReducer }),
  provideEffects(AuthEffects),
];
