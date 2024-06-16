
import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ChatOverviewComponent } from './pages/chat-overview/chat-overview.component';
import { ConversationComponent } from './pages/conversation/conversation.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { ProfileComponent as ProfileComponent } from './pages/profile/profile.component';
import { StartConversationComponent } from './pages/start-conversation/start-conversation/start-conversation.component';
import { TestByTimComponent } from './components/test-by-tim/test-by-tim.component';




export const routes: Routes = [
  { path: '', component: AppComponent, canActivate: [AuthGuard] },
  { path: 'overview', component: ChatOverviewComponent, canActivate: [AuthGuard] },
  { path: 'chat', component: ConversationComponent, canActivate: [AuthGuard] },
  { path: 'test', component: TestByTimComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent,canActivate: [AuthGuard]  },
  { path: 'friends', component: StartConversationComponent,canActivate: [AuthGuard]  },
];
