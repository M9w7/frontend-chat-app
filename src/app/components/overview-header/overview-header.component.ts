import { Component, Input } from '@angular/core';
import { AvatarComponent } from '../avatar/avatar.component';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Chats } from 'src/app/states/chat/chat.actions';
import { UserState } from 'src/app/states/user/user.state';
import { UserActions } from 'src/app/states/user/user.actions';
import { Observable } from 'rxjs';
import { User } from 'src/app/models/user.model';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-overview-header',
  standalone: true,
  imports: [AvatarComponent, AsyncPipe],
  templateUrl: './overview-header.component.html',
  styleUrl: './overview-header.component.css'
})
export class OverviewHeaderComponent {
@Input() User: Observable<User> | undefined;
@Input() UserName: string = "";
@Input() AvatarUrl: string = "";

public username: string = "";
public avatarUrl: string = "";
public user: User = {} as User;

  constructor(private router: Router, private store: Store) { }

  ngOnInit(): void {
    // this.username = this.UserName;
    this.avatarUrl = this.AvatarUrl;
    this.User?.subscribe(user => {
    if (Object.keys(user).length === 0) {
      return;
    } else {
      this.user = user
      this.username = user.username;
    }
    });
  }

  public showProfile() {
    console.log("Show Profile");
    this.router.navigate(['/profile']);
  }

  public createChat() {
    this.router.navigate(['/friends'])
  }
}
