import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
    provideAuth0({
      domain: 'dev-jrz1ocswyrel65m0.us.auth0.com',
      clientId: 'DEhqMpJwGPUNXk4Lx5mRf8AB72aKTXLO',
      authorizationParams: {
        redirect_uri: window.location.origin
      }
    }),
  ]
};
