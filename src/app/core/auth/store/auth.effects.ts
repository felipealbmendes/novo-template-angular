import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as AuthActions from './auth.actions';
import { AuthService } from '../auth.service';
import { UserProfile } from './auth.reducer';
import { environment } from '../../../../environments/environment';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private http = inject(HttpClient);
  private router = inject(Router);
  private authService = inject(AuthService);

  login$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.login),
        tap(() => this.authService.redirectToLogin())
      ),
    { dispatch: false }
  );

  handleCallback$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.handleCallback),
      exhaustMap(({ code, state }) =>
        this.http
          .post<void>(`${environment.apiUrl}/auth/callback`, {
            code,
            state,
            redirectUri: environment.oidc.redirectUri,
          })
          .pipe(
            map(() => AuthActions.loadUser()),
            catchError((error) =>
              of(AuthActions.handleCallbackFailure({ error: error.message }))
            )
          )
      )
    )
  );

  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadUser, AuthActions.handleCallbackSuccess),
      exhaustMap(() =>
        this.http.get<UserProfile>(`${environment.apiUrl}/auth/me`).pipe(
          map((user) => AuthActions.loadUserSuccess({ user })),
          catchError((error) => of(AuthActions.loadUserFailure({ error: error.message })))
        )
      )
    )
  );

  loadUserSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loadUserSuccess),
        tap(() => this.router.navigate(['/']))
      ),
    { dispatch: false }
  );

  loadUserFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loadUserFailure),
        tap(() => this.authService.redirectToLogin())
      ),
    { dispatch: false }
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      exhaustMap(() =>
        this.http
          .post<void>(`${environment.apiUrl}/auth/logout`, {})
          .pipe(map(() => AuthActions.logoutSuccess()))
      )
    )
  );

  logoutSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logoutSuccess),
        tap(() => this.authService.redirectToLogin())
      ),
    { dispatch: false }
  );
}
