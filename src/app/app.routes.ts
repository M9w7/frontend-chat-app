
import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ChatOverviewComponent } from './pages/chat-overview/chat-overview.component';
import { ConversationComponent } from './pages/conversation/conversation.component';
import { ProfilComponent } from './pages/profil/profil.component';




export const routes: Routes = [
  { path: '', component: AppComponent },
  { path: 'overview', component: ChatOverviewComponent },
  { path: 'chat', component: ConversationComponent },
  { path: 'profil', component: ProfilComponent },
];