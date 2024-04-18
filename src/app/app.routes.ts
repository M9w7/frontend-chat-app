
import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ChatOverviewComponent } from './pages/chat-overview/chat-overview.component';
import { ConversationComponent } from './pages/conversation/conversation.component';
import { AuthGuard } from '@auth0/auth0-angular';


export const routes: Routes = [
  { path: 'overview', component: ChatOverviewComponent, canActivate: [AuthGuard] },
  { path: 'chat', component: ConversationComponent, canActivate: [AuthGuard] },
];