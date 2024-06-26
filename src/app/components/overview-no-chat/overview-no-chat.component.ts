import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { set } from 'lodash';

@Component({
  selector: 'app-overview-no-chat',
  standalone: true,
  imports: [],
  templateUrl: './overview-no-chat.component.html',
  styleUrl: './overview-no-chat.component.css'
})
export class OverviewNoChatComponent {

  public hideForm: boolean = true;

  constructor(private router: Router) {}

  public navigateToFriends() {
    this.router.navigate(['/friends']);
  }

  ngOnInit() {
    setTimeout(() => {
      this.hideForm = false;
    }, 50)
  }
}
