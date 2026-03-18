import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, take, tap } from 'rxjs/operators';
import { selectAuthStatus } from './store/auth.selectors';
import * as AuthActions from './store/auth.actions';

export const authGuard: CanActivateFn = () => {
  const store = inject(Store);

  return store.select(selectAuthStatus).pipe(
    tap((status) => {
      if (status === 'idle') {
        store.dispatch(AuthActions.loadUser());
      }
    }),
    filter((status) => status !== 'idle' && status !== 'loading'),
    take(1),
    map((status) => {
      if (status === 'authenticated') {
        return true;
      }
      store.dispatch(AuthActions.login());
      return false;
    })
  );
};
