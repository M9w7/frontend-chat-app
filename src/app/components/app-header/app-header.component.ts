import { Component, Input } from '@angular/core';
import { BackButtonComponent } from '../back-button/back-button.component';
import { AvatarComponent } from '../avatar/avatar.component';
import { Router } from '@angular/router';
import { Select, Store } from '@ngxs/store';
import { UserState } from 'src/app/states/user/user.state';
import { Observable } from 'rxjs';
import { Friend, User } from 'src/app/models/user.model';
import { filter } from 'lodash';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-app-header',
  standalone: true,
  imports: [BackButtonComponent, AvatarComponent, AsyncPipe],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css'
})
export class AppHeaderComponent {
  @Input() Page: "overview" | "chat" | "friends" | "profile" | null = null
  @Input() Title: string = ""

  public page: "overview" | "chat" | "friends" | "profile" | null = null
  public title: string =  ""
  public username: string = ""
  public avatarUrl: string = ""
  public friend: Friend | null = null

  @Select(UserState.getMyUser) myUser$!: Observable<User>;
  @Select(UserState.getSelectedFriend) selectedFriend$!: Observable<Friend | null>

  constructor(private router: Router, private store: Store) {}

  ngOnInit(): void {
    this.page = this.Page
    this.title = this.Title

    this.myUser$.subscribe((myUser: User) => {
      const status = this.store.selectSnapshot(UserState.getMyUserStatus)
      if (status === "success") {
        this.username = myUser.username;
        this.avatarUrl = myUser.avatar
      }
    })
  }

  public goToFriends() {
    this.router.navigate(['/friends'])
  }

  public goToProfile() {
    this.router.navigate(['/profile'])
  }
}
