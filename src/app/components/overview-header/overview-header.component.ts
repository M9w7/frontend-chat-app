import { Component, Input } from '@angular/core';
import { AvatarComponent } from '../avatar/avatar.component';
import { Router } from '@angular/router';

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

public userName: string = "";
public avatarUrl: string = "";

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.userName = this.UserName;
    this.avatarUrl = this.AvatarUrl;
  }

  public showProfile() {
    console.log("Show Profile");
    this.router.navigate(['/profile']);
  }

  public createChat() {
    this.router.navigate(['/friends']);
  }
}
