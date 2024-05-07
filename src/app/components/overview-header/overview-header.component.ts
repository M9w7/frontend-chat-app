import { Component, Input } from '@angular/core';
import { AvatarComponent } from '../avatar/avatar.component';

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

  constructor() { }

  ngOnInit(): void {
    this.userName = this.UserName;
    this.avatarUrl = this.AvatarUrl;
  }
}
