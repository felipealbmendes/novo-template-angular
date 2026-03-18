import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

interface ErrorReport {
  url: string;
  method: string;
  status: number;
  message: string;
}

export const errorReporterInterceptor: HttpInterceptorFn = (req, next) => {
  const http = inject(HttpClient);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (req.url !== environment.errorReporterUrl) {
        const payload: ErrorReport = {
          url: req.url,
          method: req.method,
          status: error.status,
          message: error.message,
        };

        http.post<void>(environment.errorReporterUrl, payload).subscribe({ error: () => {} });
      }

      return throwError(() => error);
    })
  );
};
