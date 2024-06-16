import { Component, Input } from '@angular/core';
import { Friend } from 'src/app/models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';


@Component({
  selector: 'app-start-conversation-card',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './start-conversation-card.component.html',
  styleUrl: './start-conversation-card.component.css'
})
export class StartConversationCardComponent {
  @Input() friend!: Friend;
}
