import { ChangeDetectorRef, Component, Input, Pipe, PipeTransform } from '@angular/core';
import { Chat } from 'src/app/models/chat.model';
import { Friend } from 'src/app/models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';
import { DatePipe, formatDate } from '@angular/common';
import { Store } from '@ngxs/store';
import { Chats as ChatActions } from 'src/app/states/chat/chat.actions';
import { UserState } from 'src/app/states/user/user.state';
import { ShowDeleteModal } from 'src/app/states/component/component.action';
import { UserActions } from 'src/app/states/user/user.actions';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-overview-chat',
  standalone: true,
  imports: [AvatarComponent, DatePipe],
  templateUrl: './overview-chat.component.html',
  styleUrl: './overview-chat.component.css'
})
export class OverviewChatComponent {
  @Input() Chat: Chat = {} as Chat;
  
  public friend: Friend = {} as Friend;
  public chat: Chat = {} as Chat;

  constructor(private userService: UserService, private store: Store, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    // const friendId = this.Chat.participantIds.find(id => id !== myUserId);
    // if (friendId) {
    //   this.friend = this.store.selectSnapshot(UserState.getFriendById)(friendId);
    // }



    if (!this.Chat.friend) {
      const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
      const friendId = this.Chat.participantIds.find(id => id !== myUserId);
      this.userService.fetchUserById(myUserId, friendId!)
      .then(friend => {
        this.chat = { ...this.Chat, friend };
        this.friend = friend;
        this.cdr.detectChanges();
      });
    } else {
      this.chat = this.Chat;
      this.cdr.detectChanges();
    }


    document.addEventListener('contextmenu', (event) => {
      event.preventDefault();
    })
  }

  displayDate(value: string | Date): string | undefined {
    const now = new Date();
    const date = new Date(value);
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return formatDate(date, 'hh:mm a', 'en-US');
    } else if (diffInDays === 1) {
      return 'Yesterday';
    } else if (diffInDays > 1 && diffInDays < 7) {
      return formatDate(date, 'EEEE', 'en-US');
    } else {
      return formatDate(date, 'MM/dd/yy', 'en-US');
    } 
  }

  showDeleteModal(event: Event, chat: Chat) {
    event.stopPropagation();
    this.store.dispatch(new ChatActions.Select(chat.chatId));

    const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    const friendId = chat.participantIds.find(id => id !== myUserId);
    if (friendId) {
      this.store.dispatch(new UserActions.SelectFriend({ userId: friendId, friend: null }));
      this.store.dispatch(new ShowDeleteModal)
    }
  }
}


