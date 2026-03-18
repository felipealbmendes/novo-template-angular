import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

const STATE_KEY = 'auth_state';

@Injectable({ providedIn: 'root' })
export class AuthService {
  redirectToLogin(): void {
    const state = crypto.randomUUID();
    sessionStorage.setItem(STATE_KEY, state);
    window.location.href = this.buildAuthUrl(state);
  }

  validateState(state: string): boolean {
    const stored = sessionStorage.getItem(STATE_KEY);
    sessionStorage.removeItem(STATE_KEY);
    return stored === state;
  }

  private buildAuthUrl(state: string): string {
    const { issuer, clientId, redirectUri } = environment.oidc;
    const params = new URLSearchParams({
      response_type: 'code',
      scope: 'openid profile email',
      client_id: clientId,
      redirect_uri: redirectUri,
      state,
    });
    return `${issuer}/protocol/openid-connect/auth?${params}`;
  }
}
