import { Component } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, filter, pipe, takeUntil } from 'rxjs';
import Sortable from 'sortablejs';
import { OverviewChatComponent } from 'src/app/components/overview-chat/overview-chat.component';
import { OverviewFavoritComponent } from 'src/app/components/overview-favorit/overview-favorit.component';
import { OverviewHeaderComponent } from 'src/app/components/overview-header/overview-header.component';
import { Chat } from 'src/app/models/chat.model';
import { Friend, User } from 'src/app/models/user.model';
import { ChatState } from 'src/app/states/chat/chat.state';
import { MessageState } from 'src/app/states/message/message.state';
import { FetchMyFriends } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';
import { Chats as ChatActions } from 'src/app/states/chat/chat.actions';
import { Router } from '@angular/router';
// import { DragDropModule } from '@angular/cdk/drag-drop';


@Component({
  selector: 'app-chat-overview',
  standalone: true,
  imports: [OverviewHeaderComponent, OverviewFavoritComponent, OverviewChatComponent],
  templateUrl: './chat-overview.component.html',
  styleUrl: './chat-overview.component.css'
})
export class ChatOverviewComponent {
  public userName: string = "";
  public avatarUrl: string = "";
  public favoritList: Friend[] = [];
  public chats: Chat[] = [];
  public hideDeleteZone: boolean = true;

  private destroy$: Subject<boolean> = new Subject<boolean>();
  private myUser: User = {} as User;

  constructor(private store: Store, private router: Router) { }

  ngOnInit() {
    this.store.select(UserState.getMyUser)
    .pipe(
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    )
    .subscribe((myUser: User) => {
      this.userName = myUser.userName;
      this.avatarUrl = myUser.avatar;
      this.myUser = myUser;
    });

    this.store.select(UserState.getMyFriendsStatus)
    .pipe(
      distinctUntilChanged(),
      takeUntil(this.destroy$),
      filter((state: string) => state === "success")
    )
    .subscribe(() => {
      this.myUser.favorites.forEach((userId: string) => {
        console.log("UserId", userId)
        const friend: Friend = this.store.selectSnapshot(UserState.getFriendById)(userId)
        console.log("Friend", friend)
          if (friend) {
            this.favoritList.push(friend);
          }
      });
      this.favoritList.push({userId: "", userName: "", avatar: "", status: ""});
    });

    this.store.select(ChatState.getChats)
    .pipe(
      // distinctUntilChanged(),
      takeUntil(this.destroy$),
      // filter((chats: Chat[]) => chats.length > 0)
    ).subscribe((chats: Chat[]) => {
      console.log("Chats", chats)
      this.chats = chats;
    });



    // this.favoritList = friends;
    // this.favoritList.push({userId: "", userName: "", avatar: "", status: "", chatId: ""});
    // this.chats = chats;

    const favoritRow: HTMLElement = document.getElementById('favorit-row') as HTMLElement;
    const deleteZone: HTMLElement = document.getElementsByClassName('deleteZone')[0] as HTMLElement;
    this.initializeSortable(favoritRow, deleteZone);
  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.complete();
  }

  initializeSortable(favoritRow: HTMLElement, deleteZone: HTMLElement) {
    new Sortable(favoritRow, {
      group: {
        name: 'shared',
        put: false
      },
      animation: 150,
      filter: '.blockCard', // 'blockCard' class is not draggable
      direction: 'horizontal',
      onEnd: (evt) => this.handleEnd(evt, favoritRow, deleteZone),
      onStart: () => this.handleStart(deleteZone),
      onRemove: (evt) => this.handleRemove(evt, this.favoritList, deleteZone),
      onMove: (evt) => this.handleMove(evt, deleteZone)
    });
    new Sortable(deleteZone, {
      group: 'shared',
      animation: 150,
    });
  }

  handleEnd(evt: Sortable.SortableEvent, favoritRow: HTMLElement, deleteZone: HTMLElement) {
    const addButton = favoritRow.querySelector('.blockCard')?.parentElement?.parentElement;
    deleteZone.classList.add('hidden');
    if (evt.newIndex && addButton) {
      if (evt.item && evt.newIndex >= Array.from(favoritRow.children).indexOf(addButton)) {
        favoritRow.insertBefore(evt.item, addButton);
      }
    }
  }

  handleStart(deleteZone: HTMLElement) {
    deleteZone.classList.remove('hidden');
    deleteZone.classList.add('border-dashed');
    deleteZone.style.boxShadow = "none"
    document.getElementsByClassName('deleteInfo')[0].classList.remove('hidden'); 
  }

  handleRemove(evt: Sortable.SortableEvent, favoritList: Friend[], deleteZone: HTMLElement) {
    this.favoritList.splice(evt.oldIndex!, 1);  
    deleteZone.classList.remove('border-4');
    deleteZone.classList.remove('border-error-3');
    console.log("new Favs", favoritList)
  }

  handleMove(evt: Sortable.MoveEvent, deleteZone: HTMLElement) {
    if (evt.to === deleteZone) {
      console.log("Moving to deleteZone")
      deleteZone.classList.remove('border-dashed');
      deleteZone.classList.add('border-4');
      deleteZone.classList.add('border-error-3');
      document.getElementsByClassName('deleteInfo')[0].classList.add('hidden');
    }
    else {
      console.log("Moving to favoritRow")
      deleteZone.classList.add('border-dashed');
      deleteZone.classList.remove('border-4');
      deleteZone.classList.remove('border-error-3');
      deleteZone.style.boxShadow = "none"
      document.getElementsByClassName('deleteInfo')[0].classList.remove('hidden'); 
    }
  }

  public selectChat(chat: Chat) {
    console.log("Selecting Chat", chat)
    this.store.dispatch(new ChatActions.Select(chat.chatId));
    this.router.navigate(['/chat']);
  }
}



// const friends: Friend[] = [
//   {
//     userId: "2",
//     userName: "Tim Burkei",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   },
//   {
//     userId: "3",
//     userName: "MoritzKönigDerTiksUndToks RennernklsNDSLKMCLÖSmcdlösmclönklNCLKÖNLKÖCMKLSMCLKMSDCKLSDCMKLSDMCKLSDMCKLDSMCKLDSMCKLsmdcklmsdklcmsdklcmsdklcmklscmklsMCDKLsmcklmsdklcmsklc",
//     avatar: "",
//     status: "Dropshipping Guru",
//     // chatId: "1",
//   },
//   {
//     userId: "4",
//     userName: "Niklas",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   },
//   {
//     userId: "5",
//     userName: "Jhonny",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   }, 
//   {
//     userId: "6",
//     userName: "Anna",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   }, 
//   {
//     userId: "6",
//     userName: "Darwin",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   }, 
//   {
//     userId: "6",
//     userName: "Gertrud",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   }, 
//   {
//     userId: "6",
//     userName: "Paul",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   }, 
//   {
//     userId: "6",
//     userName: "Winfried",
//     avatar: "",
//     status: "Busy",
//     // chatId: "1",
//   }, 
// ]

