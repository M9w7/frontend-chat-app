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
import { UpdateMyFavorites } from 'src/app/states/user/user.actions';

@Component({
  selector: 'app-favorit-modal',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './favorit-modal.component.html',
  styleUrl: './favorit-modal.component.css'
})
export class FavoritModalComponent {
  public friends: Friend[] = [];
  public newFavorites: Friend[] = [];
  public favoritList: string[] = [];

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
    this.favoritList = this.store.selectSnapshot(UserState.getMyUser).favorites;
  });
  this.friends = Object.values(this.store.selectSnapshot(UserState.getMyFriends))

  const $modalElement: HTMLElement = document.getElementById('favorit-modal') as HTMLElement;
  const instanceOptions: InstanceOptions = {
    id: 'favorit-modal',
    override: true
  };


  this.modal = new Modal($modalElement, modalOptions, instanceOptions);

  this.closeModal();

  this.store.select(ComponentState.getFavoritModal).subscribe((favoritModal: boolean) => {
    if (favoritModal) {
      this.modal?.show();
    } else {
      this.modal?.hide();
    }
    })
  }



  toggleFavorite(index: number) {
    const clickedFriend = document.getElementById(`friend-${index}`) as HTMLElement;
    console.log("ClickedFriend", clickedFriend)
    // const li = document.querySelectorAll('li')[index];
    const isSelected = this.isSelected(index);
    console.log("Before Toggle isSelected", this.isSelected(index))
  
    if (isSelected) {
      // Wenn das Element bereits ausgewählt ist, entfernen wir die Auswahl
      console.log("Deselected", this.friends[index].userId )
      clickedFriend.setAttribute('data-selected', 'false');
      this.removeFavorite(index);
    } else {
      // Wenn das Element nicht ausgewählt ist, fügen wir die Auswahl hinzu
      clickedFriend.setAttribute('data-selected', 'true');
      this.addFavorite(index);
      console.log("ClickedFriend", clickedFriend.getAttribute('data-selected'))
    }

    console.log("After Toggle isSelected", this.isSelected(index))
  }
  
  isSelected(index: number) {
    const li = document.getElementById(`friend-${index}`) as HTMLElement;
    if (li) {
      // console.log("isFavorite", index, this.isAlreadyFavorite(this.friends[index].userId))
      const isSelected = (li.getAttribute('data-selected') === 'true' || this.isAlreadyFavorite(this.friends[index].userId));
      return isSelected;
    }
    return false;
  }

  isAlreadyFavorite(userId: string) {
    // const favorites = this.store.selectSnapshot(UserState.getMyUser).favorites;
    return this.favoritList.includes(userId);
  }

  removeFavorite(index: number) {
    const friend = this.friends[index];
    const newFavorites = this.favoritList.filter((userId: string) => userId !== friend.userId);
    this.favoritList = newFavorites;
  }

  addFavorite(index: number) {
    const friend = this.friends[index];
    const newFavorites = this.favoritList.concat(friend.userId);
    this.favoritList = newFavorites;
  }

  closeModal() {
    if (this.modal) {
      this.modal.hide();
    }
  }

  saveFavorites() {
    const friends = this.store.selectSnapshot(UserState.getMyFriends);
    const newFavorites: string[] = [];
    this.friends.forEach((friend: Friend) => {
      const isSelected = this.isSelected(this.friends.indexOf(friend));
      if (isSelected) {
        newFavorites.push(friend.userId);
      }
    });

    this.store.dispatch(new UpdateMyFavorites(newFavorites));

    console.log("NewFavorites", newFavorites)
    this.closeModal();
  }
}

