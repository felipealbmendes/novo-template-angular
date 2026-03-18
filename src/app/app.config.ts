import { ApplicationConfig } from '@angular/core';
import { MAT_RIPPLE_GLOBAL_OPTIONS, RippleGlobalOptions } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorReporterInterceptor } from './core/interceptors/error-reporter.interceptor';
import { rootStoreProviders } from './core/root.store';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: MAT_RIPPLE_GLOBAL_OPTIONS, useValue: { disabled: true } as RippleGlobalOptions },
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor, errorReporterInterceptor])),
    provideStore(),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),
    ...rootStoreProviders,
  ],
};
