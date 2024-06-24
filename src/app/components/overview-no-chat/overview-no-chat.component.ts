import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview-no-chat',
  standalone: true,
  imports: [],
  templateUrl: './overview-no-chat.component.html',
  styleUrl: './overview-no-chat.component.css'
})
export class OverviewNoChatComponent {

  constructor(private router: Router) {}

  public navigateToFriends() {
    this.router.navigate(['/friends']);
  }
}
