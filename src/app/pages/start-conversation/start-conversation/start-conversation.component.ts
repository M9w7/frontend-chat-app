import { Component } from '@angular/core';
import { StartConversationBadgeComponent } from 'src/app/components/start-conversation-badge/start-conversation-badge.component';
import { StartConversationCardComponent } from 'src/app/components/start-conversation-card/start-conversation-card.component';
import { StartConversationSearchComponent } from 'src/app/components/start-conversation-search/start-conversation-search.component';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';


@Component({
  selector: 'app-start-conversation',
  standalone: true,
  imports: [StartConversationSearchComponent,StartConversationCardComponent,StartConversationBadgeComponent,UniversalBackbuttonComponent],
  templateUrl: './start-conversation.component.html',
  styleUrl: './start-conversation.component.css'
})
export class StartConversationComponent {

}
