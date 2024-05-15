import { Component, Input } from '@angular/core';
import { Friend } from 'src/app/models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';
import { Store } from '@ngxs/store';
import { ShowFavoritModal } from 'src/app/states/component/component.action';

@Component({
  selector: 'app-overview-favorite',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './overview-favorite.component.html',
  styleUrl: './overview-favorite.component.css'
})
export class OverviewFavoriteComponent {
  @Input() Index: number = -1;
  @Input() Favorit: Friend = {} as Friend;
  @Input() Last: boolean = false;
  public index: number = -1;
  public favorite: Friend  = {} as Friend;
  public last: boolean = false;
  constructor(private store: Store) {}

  ngOnInit() {
    this.index = this.Index;
    this.favorite = this.Favorit;
    this.last = this.Last;
  }

  getShortName(name: string): string {
    return name.split(" ")[0];
  }

  toogleModal() {
    this.store.dispatch(new ShowFavoritModal());
  }

}
