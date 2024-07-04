// Angular imports
import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';

// Models
import { Chat } from 'src/app/models/chat.model';
import { Friend } from 'src/app/models/user.model';

// Custom Components
import { AvatarComponent } from '../avatar/avatar.component';
import { ShowDeleteModal } from 'src/app/states/component/component.action';

// State Management
import { Store } from '@ngxs/store';
import { Chats as ChatActions } from 'src/app/states/chat/chat.actions';
import { UserState } from 'src/app/states/user/user.state';
import { UserActions } from 'src/app/states/user/user.actions';
import { UserService } from 'src/app/services/user.service';
import { differenceInDays, format, isToday, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';

@Component({
  selector: 'app-overview-chat',
  standalone: true,
  imports: [AvatarComponent, DatePipe],
  templateUrl: './overview-chat.component.html',
  styleUrl: './overview-chat.component.css'
})
export class OverviewChatComponent {
  // Pass in the chat object. No direct subscription to the state, like it is in the message.component.
  @Input() Chat: Chat = {} as Chat;
  
  // Class variables, that are passed to the html
  public friend: Friend = {} as Friend;
  public chat: Chat = {} as Chat;

  constructor(private userService: UserService, private store: Store) {}

  ngOnInit() {
    // If the chat object does not provide a friend object, we manually fetch the friend again.
    // This step is for securing, that we always have a friend object, even when we just started a new conversation
    if (!this.Chat.friend) {
      const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
      const friendId = this.Chat.participantIds.find(id => id !== myUserId);
      // Only time, when we use a service directly in a component
      // Because this should be an anomaly, because when fetching data from the database the user should be included
      this.userService.fetchUserById(myUserId, friendId!)
      .then(friend => {
        // Alter the chat Object, and add a friend object to it
        this.chat = { ...this.Chat, friend };
        this.friend = friend;
      });
    } else {
      // If all data is provided, then just assign the value
      this.chat = this.Chat;
    }

    // For the mobile version, prevent showing the context menu, when long pressing on a chat element
    // If this would be deactivated, whenever you longrpess, it would count as a right click
    document.addEventListener('contextmenu', (event) => {
      event.preventDefault();
    })
  }

  /**
   * Pass in a date and get a formatted version of it.
   * Depending on the difference in days betwenen the timestamp and now, different formats are returned
   * If the chat is from today, get a time like 12:03 am
   * If the chat is within the last 7 days, get a weekday like Mon for Monday
   * If the chat is older than that, return a date like this: Jul  03, 24
   * @param value Pass in the timestamp of the last chat
   * @returns The formatted date
   */
  displayDate(value: string | Date): string | undefined {
    const date = typeof value === 'string' ? parseISO(value) : value;

    if (isToday(date)) {
      return format(date, 'hh:mm a', { locale: enUS });
    } else {
      const diffInDays = differenceInDays(new Date(), date);
      if (diffInDays > 1 && diffInDays < 7) {
        return format(date, 'EEE', { locale: enUS });
      } else {
        return format(date, 'MMM dd, yy', { locale: enUS });
      }
    }
  }

  /**
   * This function triggers the deletion modal
   * For that, we first send the selected chat to the state.
   * Then we also determine which friend belongs to the conversation and also mark hime as selected
   * Finally dispatch the action, that will trigger the deletemodal to show up, via statemanagement
   * @param event Pass in an event object
   * @param chat Pass in the selected chat for deletion
   */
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


