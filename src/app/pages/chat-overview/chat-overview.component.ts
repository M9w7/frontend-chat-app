import { Component } from '@angular/core';
import { OverviewChatComponent } from 'src/app/components/overview-chat/overview-chat.component';
import { OverviewFavoritComponent } from 'src/app/components/overview-favorit/overview-favorit.component';
import { OverviewHeaderComponent } from 'src/app/components/overview-header/overview-header.component';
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

  ngOnInit() {
    friends.map((friend) => {
      friend.userName = friend.userName.split(" ")[0];
    })
    this.favoritList = friends;
    this.favoritList.push({userId: "", userName: "", avatar: "", status: "", chatId: ""});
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
    userId: "2",
    userName: "MoritzKönigDerTiksUndToks RennernklsNDSLKMCLÖSmcdlösmclönklNCLKÖNLKÖCMKLSMCLKMSDCKLSDCMKLSDMCKLSDMCKLDSMCKLDSMCKLsmdcklmsdklcmsdklcmsdklcmklscmklsMCDKLsmcklmsdklcmsklc",
    avatar: "",
    status: "Dropshipping Guru",
    chatId: "1",
  },
  {
    userId: "2",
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
