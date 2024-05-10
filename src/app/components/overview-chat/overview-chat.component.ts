import { Component, Input, Pipe, PipeTransform } from '@angular/core';
import { Chat } from 'src/app/models/chat.model';
import { Friend } from 'src/app/models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';
import { DatePipe, formatDate } from '@angular/common';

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

  ngOnInit() {
    // this.friend = this.Chat.participant_ids[0];
    this.friend = friend;
    this.chat = this.Chat;
  }

  displayDate(value: string | Date): string | undefined {
    const now = new Date();
    const date = new Date(value);
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return formatDate(date, 'HH:mm', 'en');
    } else if (diffInDays === 1) {
      return 'Yesterday';
    } else if (diffInDays > 1 && diffInDays < 7) {
      return formatDate(date, 'EEEE', 'en');
    } else {
      return formatDate(date, 'dd.MM.yy', 'en');
    } 
  }
}

const friend: Friend = {
  userId: "2",
  userName: "Tim Burkei",
  avatar: "",
  status: "Busy",
  // chatId: "1",
};

