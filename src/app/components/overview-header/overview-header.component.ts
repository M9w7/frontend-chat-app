import { Component, Input } from '@angular/core';
import { AvatarComponent } from '../avatar/avatar.component';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Chats } from 'src/app/states/chat/chat.actions';
import { UserState } from 'src/app/states/user/user.state';
import { UserActions } from 'src/app/states/user/user.actions';

@Component({
  selector: 'app-overview-header',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './overview-header.component.html',
  styleUrl: './overview-header.component.css'
})
export class OverviewHeaderComponent {
@Input() UserName: string = "";
@Input() AvatarUrl: string = "";

public username: string = "";
public avatarUrl: string = "";

  constructor(private router: Router, private store: Store) { }

  ngOnInit(): void {
    this.username = this.UserName;
    this.avatarUrl = this.AvatarUrl;
  }

  public showProfile() {
    console.log("Show Profile");
    this.router.navigate(['/profile']);
  }

  public createChat() {
    //TODO: Remove the Test for creating a chat and replace with navigation to friends page
    this.router.navigate(['/friends'])

    // const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    // const friendId = "auth0|6668b21538617bdf5245d07d"
    // if (friendId) {
    //   this.store.dispatch(new UserActions.SelectFriend(friendId));
    // }

    // const chatId = `chat_${myUserId}_${friendId}`
    // this.store.dispatch(new Chats.Select(chatId));


    // this.router.navigate(['/chat']);

  }
}
