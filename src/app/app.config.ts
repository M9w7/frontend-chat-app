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
import { UserState } from './states/user/user.state';
import { ChatState } from './states/chat/chat.state';
import { ComponentState } from './states/component/component.state';
import { Socket } from 'socket.io-client';
import { SocketState } from './states/socket/socket.state';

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
        MessageState, UserState, ChatState, ComponentState, SocketState
      ], 
      { developmentMode: true })
    ),
    importProvidersFrom(
      NgxsReduxDevtoolsPluginModule.forRoot({})
    ),
  ]
};
