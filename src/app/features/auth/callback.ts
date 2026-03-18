import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthService } from '../../core/auth/auth.service';
import * as AuthActions from '../../core/auth/store/auth.actions';

@Component({
  selector: 'app-callback',
  standalone: true,
  templateUrl: 'callback.html',
})
export class Callback implements OnInit {
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private authService = inject(AuthService);

  ngOnInit(): void {
    const code = this.route.snapshot.queryParamMap.get('code');
    const state = this.route.snapshot.queryParamMap.get('state');

    if (!code || !state || !this.authService.validateState(state)) {
      this.store.dispatch(AuthActions.login());
      return;
    }

    this.store.dispatch(AuthActions.handleCallback({ code, state }));
  }
}
