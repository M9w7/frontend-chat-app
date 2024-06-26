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
import { Chats } from 'src/app/states/chat/chat.actions';
import { ChatState } from 'src/app/states/chat/chat.state';
import { Chat } from 'src/app/models/chat.model';
import { ShowToast } from 'src/app/states/component/component.action';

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
    })

    this.sortableList = document.getElementById('sortable-list') as HTMLElement;
    this.favoritSortable = new Sortable(this.sortableList, {
      animation: 150,
      ghostClass: 'blue-background-class',
      // forceAutoScrollFallback: true,
      forceFallback: true,
      fallbackTolerance: 5,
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
    const favorites: Friend[] = this.store.selectSnapshot(UserState.getMyFavorites)
    if (evt.oldIndex !== undefined && evt.newIndex !== undefined) {
      const movedItem = favorites.splice(evt.oldIndex, 1)[0];
      favorites.splice(evt.newIndex, 0, movedItem);
    }
  
    const favoriteIds: string[] = favorites.map((favorite: Friend) => favorite.userId)
    this.store.dispatch(new FavoriteActions.UpdateOrder(favoriteIds));
  
    let updatedUser = { ...this.store.selectSnapshot(UserState.getMyUser) };
    updatedUser.favorites = favoriteIds;
    this.store.dispatch(new UserActions.UpdateMyUser(updatedUser));
  }

  deleteFavorite(index: number){
    const favorites = this.store.selectSnapshot(UserState.getMyFavorites)
    const userId = favorites[index].userId
    this.store.dispatch(new FavoriteActions.Remove(userId));
    this.store.dispatch(new UserActions.UpdateMyUser(this.store.selectSnapshot(UserState.getMyUser)));
  }

  showChat(favorite: Friend) {
    this.store.dispatch(new UserActions.SelectFriend({ userId: favorite.userId, friend: null }));
    const selectedChat: Chat | undefined = this.store.selectSnapshot(ChatState.getChatByParticipantIds)([favorite.userId, this.store.selectSnapshot(UserState.getMyUser).userId]);
    let chatId: string | null = null;
    if (selectedChat) {
      chatId = selectedChat.chatId;
    } else {
      chatId = `chat_${this.store.selectSnapshot(UserState.getMyUser).userId}_${favorite.userId}`
    }

    if (!chatId){
      this.store.dispatch(new ShowToast('Failed to create new chat. Chat id not found', 'error'));
      console.error("ChatId not found. Failed to create new chat.")
    }
    this.store.dispatch(new Chats.Select(chatId));
    this.router.navigate(['/chat']);  
  }
}
