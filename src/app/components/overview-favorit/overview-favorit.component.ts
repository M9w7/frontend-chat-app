import { Component, Input } from '@angular/core';
import { Friend } from 'src/app/models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';

@Component({
  selector: 'app-overview-favorit',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './overview-favorit.component.html',
  styleUrl: './overview-favorit.component.css'
})
export class OverviewFavoritComponent {
@Input() Favorit: Friend = {} as Friend;
@Input() Last: boolean = false;
public favorit: Friend = {} as Friend;
public last: boolean = false;
  constructor() {}

  ngOnInit() {
    this.favorit = this.Favorit;
    this.last = this.Last;
  }

  getShortName(name: string): string {
    return name.split(" ")[0];
  }

}
