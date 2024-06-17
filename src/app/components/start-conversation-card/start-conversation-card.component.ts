import { Component, Input } from '@angular/core';
import { Friend } from 'src/app/models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';
import { Store } from '@ngxs/store';
import { Chats } from 'src/app/states/chat/chat.actions';
import { UserActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';
import { Router } from '@angular/router';
import { ChatState } from 'src/app/states/chat/chat.state';
import { Chat } from 'src/app/models/chat.model';


@Component({
  selector: 'app-start-conversation-card',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './start-conversation-card.component.html',
  styleUrl: './start-conversation-card.component.css'
})
export class StartConversationCardComponent {
  @Input() friend!: Friend;

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {

  }

  public startConversation() {
    const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    this.store.dispatch(new UserActions.SelectFriend({ userId: null, friend: this.friend }));
    console.log("Selected Friend:", this.friend)
    const friendId = this.friend.userId

    const chatIdOne = `chat_${friendId}_${myUserId}`
    const chatIdTwo = `chat_${myUserId}_${friendId}`

    const IdOneExists = this.store.selectSnapshot(ChatState.getChatById)(chatIdOne)
    const IdTwoExists = this.store.selectSnapshot(ChatState.getChatById)(chatIdTwo)

    let selectedChat: string | null = null
    if (IdOneExists) {
      selectedChat = chatIdOne
    } else if (IdTwoExists) {
      selectedChat = chatIdTwo
    } else {
      selectedChat = chatIdTwo
    }


    this.store.dispatch(new Chats.Select(selectedChat));

    this.router.navigate(['/chat']);
  }
}
