import { Component, Input } from '@angular/core';
import { BackButtonComponent } from '../back-button/back-button.component';
import { AvatarComponent } from '../avatar/avatar.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-app-header',
  standalone: true,
  imports: [BackButtonComponent, AvatarComponent],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css'
})
export class AppHeaderComponent {
  @Input() Page: "overview" | "chat" | "friends" | "profile" | null = null
  @Input() Title: string = ""
  @Input() UserName: string = ""
  @Input() AvatarUrl: string = ""

  public page: "overview" | "chat" | "friends" | "profile" | null = null
  public title: string =  ""
  public username: string = ""
  public avatarUrl: string = ""

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.page = this.Page
    this.title = this.Title
    this.username = this.UserName
    this.avatarUrl = this.AvatarUrl
  }

  public goToFriends() {
    this.router.navigate(['/friends'])
  }

  public goToProfile() {
    this.router.navigate(['/profile'])
  }
}
