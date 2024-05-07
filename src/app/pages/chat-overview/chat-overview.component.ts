import { Component } from '@angular/core';
import { OverviewChatComponent } from 'src/app/components/overview-chat/overview-chat.component';
import { OverviewFavoritComponent } from 'src/app/components/overview-favorit/overview-favorit.component';
import { OverviewHeaderComponent } from 'src/app/components/overview-header/overview-header.component';
import { Chat } from 'src/app/models/chat.model';
import { Friend, User } from 'src/app/models/user.model';

@Component({
  selector: 'app-chat-overview',
  standalone: true,
  imports: [OverviewHeaderComponent, OverviewFavoritComponent, OverviewChatComponent],
  templateUrl: './chat-overview.component.html',
  styleUrl: './chat-overview.component.css'
})
export class ChatOverviewComponent {
  public userName: string = "Eric Bernet Heiden a a a";
  public avatarUrl: string = "";
  public favoritList: Friend[] = [];
  public chats: Chat[] = chats;

  ngOnInit() {
    this.favoritList = friends;
    this.favoritList.push({userId: "", userName: "", avatar: "", status: "", chatId: ""});
    this.chats = chats;
  }
}

const friends: Friend[] = [
  {
    userId: "2",
    userName: "Tim Burkei",
    avatar: "",
    status: "Busy",
    chatId: "1",
  },
  {
    userId: "3",
    userName: "MoritzKönigDerTiksUndToks RennernklsNDSLKMCLÖSmcdlösmclönklNCLKÖNLKÖCMKLSMCLKMSDCKLSDCMKLSDMCKLSDMCKLDSMCKLDSMCKLsmdcklmsdklcmsdklcmsdklcmklscmklsMCDKLsmcklmsdklcmsklc",
    avatar: "",
    status: "Dropshipping Guru",
    chatId: "1",
  },
  {
    userId: "4",
    userName: "Niklas",
    avatar: "",
    status: "Busy",
    chatId: "1",
  },
  {
    userId: "2",
    userName: "Jhonny",
    avatar: "",
    status: "Busy",
    chatId: "1",
  }, 
]

const chats: Chat[] = [
  {
    chatId: "1",
    participant_ids: ["2", "1"],
    lastMessage: {
      chatId: "1",
      receiverId: "1",
      messageId: "1",
      senderId: "2",
      textMessage: "Hey, wie gehts?",
      timestamp: new Date(),
      type: "text",
      imageUrls: [],
      sendingState: "sent",
    },
    event: "update",
  },
  {
    chatId: "2",
    participant_ids: ["3", "1"],
    lastMessage: {
      chatId: "1",
      receiverId: "1",
      messageId: "1",
      senderId: "2",
      textMessage: "Hey, wie gehts? Hast du schon den Socket angebunden? Hab noch nichts auf Git gesehen.",
      timestamp: new Date(Date.now() - 2  * 24 * 60 * 60 * 1000),
      type: "text",
      imageUrls: [],
      sendingState: "sent",
    },
    event: "update",
  },
]
