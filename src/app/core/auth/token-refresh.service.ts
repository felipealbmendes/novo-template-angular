import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, finalize, shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TokenRefreshService {
  private http = inject(HttpClient);
  private refresh$: Observable<void> | null = null;

  refresh(): Observable<void> {
    if (!this.refresh$) {
      this.refresh$ = this.http
        .post<void>(`${environment.apiUrl}/auth/refresh`, {})
        .pipe(
          shareReplay(1),
          finalize(() => (this.refresh$ = null))
        );
    }
    return this.refresh$;
  }
}
