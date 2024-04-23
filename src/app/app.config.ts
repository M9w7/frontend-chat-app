import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';
import { environment } from '@environments/environment';

import { routes } from './app.routes';

import { NgxsModule } from '@ngxs/store';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { MessageState } from './states/message/message.state';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideAnimations} from '@angular/platform-browser/animations'

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimationsAsync(),
    provideAnimations(),
    provideRouter(routes),
    provideAuth0({
      domain: environment.auth0.domain,
      clientId: environment.auth0.clientId,
      authorizationParams: {
        redirect_uri: window.location.origin
      }
    }),
    importProvidersFrom(
      NgxsModule.forRoot([
        MessageState,
      ], 
      { developmentMode: true})
    ),
    importProvidersFrom(
      NgxsReduxDevtoolsPluginModule.forRoot({})
    ),
  ]
};
