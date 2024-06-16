import { Component, Input } from '@angular/core';
import { Store } from '@ngxs/store';
import { UserState } from 'src/app/states/user/user.state';

@Component({
  selector: 'app-message-start-conversation',
  standalone: true,
  imports: [],
  templateUrl: './message-start-conversation.component.html',
  styleUrl: './message-start-conversation.component.css'
})
export class MessageStartConversationComponent {

    public me: string = "";
    public friend: string = "";

    constructor(private store: Store) {}

    ngOnInit(): void {  
      this.me = this.store.selectSnapshot(UserState.getMyUser).userName
      this.friend = this.store.selectSnapshot(UserState.getSelectedFriend)?.userName!

      if (!this.friend) {
        this.friend = "Moritz Renner"
      }

      this.me = "Eric Bernet"
    }

}
