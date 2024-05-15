import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import { UserState } from 'src/app/states/user/user.state';
import { OverviewFavoriteComponent } from '../overview-favorit/overview-favorite.component';
import { Friend } from 'src/app/models/user.model';
import Sortable from 'sortablejs';
import { FavoriteActions, UserActions } from 'src/app/states/user/user.actions';
import { User } from '@auth0/auth0-angular';
import { Subject } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview-favorite-list',
  standalone: true,
  imports: [AsyncPipe, OverviewFavoriteComponent],
  templateUrl: './overview-favorite-list.component.html',
  styleUrl: './overview-favorite-list.component.css'
})
export class OverviewFavoriteListComponent {
  public favorites$ = this.store.select(UserState.getMyFavorites);
  private sortableList: HTMLElement = document.getElementById('sortable-list') as HTMLElement;
  private deleteZone = document.getElementsByClassName('deleteZone')[0] as HTMLElement;
  
  private destroy$ = new Subject<void>();
  private favoritSortable: Sortable | null = null;
  private favoritesHaveChanged: boolean = false;
  
  
  constructor(private store: Store, private router: Router) { }

  ngOnInit() {

    this.favorites$.subscribe((favorites: Friend[]) => {
      console.log("favorites subscribe", favorites)
    })

    this.sortableList = document.getElementById('sortable-list') as HTMLElement;
    console.log("sortableList", this.sortableList);
    this.favoritSortable = new Sortable(this.sortableList, {
      animation: 150,
      ghostClass: 'blue-background-class',
      onEnd: (evt) => {this.endDragging(evt)},
    });
  }

  ngOnDestroy() {
    if (this.favoritesHaveChanged) {
      this.store.dispatch(new UserActions.ToDataBase());
    }
    this.destroy$.next();
    this.destroy$.complete();
  }

  endDragging(evt: Sortable.SortableEvent) {
    console.log("Old index", evt.oldIndex)
    console.log("New index", evt.newIndex)
  
    const favorites: Friend[] = this.store.selectSnapshot(UserState.getMyFavorites)
    if (evt.oldIndex !== undefined && evt.newIndex !== undefined) {
      const movedItem = favorites.splice(evt.oldIndex, 1)[0];
      favorites.splice(evt.newIndex, 0, movedItem);
    }

    const favoriteIds: string[] = favorites.map((favorite: Friend) => favorite.userId)
    this.store.dispatch(new FavoriteActions.UpdateOrder(favoriteIds));
  }

  deleteFavorite(index: number){
    const favorites = this.store.selectSnapshot(UserState.getMyFavorites)
    const userId = favorites[index].userId
    this.store.dispatch(new FavoriteActions.Remove(userId));
  }

  showChat(favorite: Friend) {
    this.store.dispatch(new UserActions.SelectFriend(favorite.userId));
    this.router.navigate(['/chat']);  
  }
}
