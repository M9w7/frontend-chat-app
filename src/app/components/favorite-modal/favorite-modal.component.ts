import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import { Modal } from 'flowbite';
import type { ModalOptions, ModalInterface } from 'flowbite';
import type { InstanceOptions } from 'flowbite';
import { Friend } from 'src/app/models/user.model';
import { UserState } from 'src/app/states/user/user.state';
import { AvatarComponent } from '../avatar/avatar.component';
import { ChangeDetectorRef } from '@angular/core';
import { ComponentState } from 'src/app/states/component/component.state';
import { CloseFavoritModal, ShowFavoritModal } from 'src/app/states/component/component.action';
import { FavoriteActions, UserActions } from 'src/app/states/user/user.actions';

@Component({
  selector: 'app-favorite-modal',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './favorite-modal.component.html',
  styleUrl: './favorite-modal.component.css'
})
export class FavoriteModalComponent {
  public friends: Friend[] = [];
  public newFavorites: Friend[] = [];
  public favoritList: string[] = [];

  private favoritsBeforeModification: string [] = [];


  private modal: ModalInterface | null = null ;

  constructor(private store: Store, private cdr: ChangeDetectorRef) { }

  
  ngOnInit() {
    const modalOptions: ModalOptions = {
      backdrop: 'dynamic',
      backdropClasses:
          'bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 z-40',
      closable: true,
      onHide: () => {
          this.store.dispatch(new CloseFavoritModal());
      },
      onShow: () => {
          console.log('modal is shown');
      },
      onToggle: () => {
          console.log('modal has been toggled');
      },

    };
    
  this.store.select(UserState.getMyUser).subscribe((user) => {
    console.log("Updating FavoritList")
    this.favoritList = user.favorites
  });

  this.favoritsBeforeModification = this.store.selectSnapshot(UserState.getMyUser).favorites;
  // this.friends = Object.values(this.store.selectSnapshot(UserState.getMyFriends))
  this.store.select(UserState.getMyFriends).subscribe((friends: { [userId: string]: Friend; }) => {
    this.friends = Object.values(friends);
  });

  const $modalElement: HTMLElement = document.getElementById('favorite-modal') as HTMLElement;
  const instanceOptions: InstanceOptions = {
    id: 'favorite-modal',
    override: true
  };


  this.modal = new Modal($modalElement, modalOptions, instanceOptions);

  this.closeModal();

  this.store.select(ComponentState.getFavoriteModal).subscribe((favoritModal: boolean) => {
    if (favoritModal) {
      this.modal?.show();
    } else {
      this.modal?.hide();
    }
    })
  }



  toggleFavorite(index: number) {
    const selectedFriendId = this.getUserIdByIndex(index)
    const isFavorite = this.isAlreadyFavorite(selectedFriendId);

    if (isFavorite) {
      this.store.dispatch(new FavoriteActions.Remove(selectedFriendId));
    } else {
      this.store.dispatch(new FavoriteActions.Add(selectedFriendId));
    }
  }

  isAlreadyFavorite(userId: string) {
    const favorites = this.store.selectSnapshot(UserState.getMyUser).favorites;
    return favorites.includes(userId);
  }

  getUserIdByIndex(index: number): string { 
    const friends = Object.values(this.store.selectSnapshot(UserState.getMyFriends))
    return friends[index].userId;
  }



  closeModal() {
    if (this.modal) {
      this.modal.hide();
      this.favoritsBeforeModification = this.store.selectSnapshot(UserState.getMyUser).favorites;
      // this.saveFavorites();
    }
  }

  restoreFavorites() {
    this.store.dispatch(new UserActions.UpdateMyUser({favorites: this.favoritsBeforeModification}));
    this.closeModal();
  }

  saveFavorites() {
    // const friends = this.store.selectSnapshot(UserState.getMyFriends);
    // const newFavorites: string[] = [];
    // this.friends.forEach((friend: Friend) => {
    //   // const isSelected = this.isSelected(this.friends.indexOf(friend));
    //   if (isSelected) {
    //     newFavorites.push(friend.userId);
    //   }
    // });

    //TODO: Save to Database
    this.store.dispatch(new UserActions.ToDataBase);
    this.closeModal();
  }
}

