import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, switchMap, throwError } from 'rxjs';
import { TokenRefreshService } from '../auth/token-refresh.service';
import * as AuthActions from '../auth/store/auth.actions';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store);
  const refreshService = inject(TokenRefreshService);

  const withCredentials = req.clone({ withCredentials: true });

  return next(withCredentials).pipe(
    catchError((error) => {
      const isUnauthorized = error.status === 401;
      const isRefreshEndpoint = req.url === `${environment.apiUrl}/auth/refresh`;

      if (!isUnauthorized || isRefreshEndpoint) {
        return throwError(() => error);
      }

      return refreshService.refresh().pipe(
        switchMap(() => next(withCredentials)),
        catchError((refreshError) => {
          store.dispatch(AuthActions.logout());
          return throwError(() => refreshError);
        })
      );
    })
  );
};
