import { Component } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, filter, pipe, takeUntil } from 'rxjs';
import Sortable from 'sortablejs';
import { OverviewChatComponent } from 'src/app/components/overview-chat/overview-chat.component';
import { OverviewHeaderComponent } from 'src/app/components/overview-header/overview-header.component';
import { Chat } from 'src/app/models/chat.model';
import { Friend, User } from 'src/app/models/user.model';
import { ChatState } from 'src/app/states/chat/chat.state';
import { MessageState } from 'src/app/states/message/message.state';
import { FavoriteActions, UserActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';
import { Chats as ChatActions } from 'src/app/states/chat/chat.actions';
import { Router } from '@angular/router';
import { OverviewFavoriteComponent } from 'src/app/components/overview-favorit/overview-favorite.component';
import { FavoriteModalComponent } from 'src/app/components/favorite-modal/favorite-modal.component';
import { OverviewFavoriteListComponent } from 'src/app/components/overview-favorite-list/overview-favorite-list.component';
import { AsyncPipe } from '@angular/common';
import { MessageGroup } from 'src/app/models/message.model';
import { ShowDeleteModal } from 'src/app/states/component/component.action';
import { DeleteModalComponent } from 'src/app/components/delete-modal/delete-modal.component';
import { set } from 'lodash';
import { OverviewNoChatComponent } from 'src/app/components/overview-no-chat/overview-no-chat.component';
import { OverviewNoOlderChatComponent } from 'src/app/components/overview-no-older-chat/overview-no-older-chat.component';
import { ToastListComponent } from 'src/app/components/toast-list/toast-list.component';

// import { FavoritModalComponent } from 'src/app/components/favorite-modal/favorite-modal.component';
// import { DragDropModule } from '@angular/cdk/drag-drop';


@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [OverviewHeaderComponent, OverviewFavoriteComponent, OverviewChatComponent, FavoriteModalComponent, OverviewFavoriteListComponent, AsyncPipe, DeleteModalComponent, OverviewNoChatComponent, OverviewNoOlderChatComponent, ToastListComponent],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css'
})
export class OverviewComponent {

  @Select(MessageState.getAllMessages) messageGroups$: Observable<{[groupId: string]: MessageGroup}> | undefined;
  @Select(UserState.getMyFavorites) favoriteList$: Observable<Friend[]> | undefined;
  @Select(UserState.getMyFriends)friends$!: Observable<Friend[]>;
  @Select(UserState.getMyUser) myUser$!: Observable<User>;
  // @Select(UserState.getFavoriteList) favoriteList$!: Observable<Friend[]>;
  @Select(ChatState.getChatsToday) chatsToday$!: Observable<Chat[]>;
  @Select(ChatState.getChats) chats$!: Observable<Chat[]>;


  public username: string = "";
  public avatarUrl: string = "";
  public favoritList: Friend[] = [];
  public chats: Chat[] = [];
  public hideDeleteZone: boolean = true;
  public hideFavoriteModal: boolean = true;
  public hideDeleteModal: boolean = true;
  public placeholderFavorit = {userId: "", username: "placeholder", avatar: "", status: ""}
  public noChatsToday: boolean = false;
  public noOlderChats: boolean = false;

  private destroy$: Subject<boolean> = new Subject<boolean>();
  private myUser: User = {} as User;
  private favoritSortable: Sortable | null = null;
  private deleteZoneSortable: Sortable | null = null;
  private pressTimer: number = 0; 
  private pressInterval: any
  private noContextMenu: HTMLCollection | null = null
  
  constructor(private store: Store, private router: Router) { }

  ngOnInit() {
    this.store.dispatch(new ChatActions.Get());
    this.store.dispatch(new UserActions.FetchMyUser());
    this.store.select(UserState.getMyUser)
    .pipe(
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    )
    .subscribe((myUser: User) => {
      this.username = myUser.username;
      this.avatarUrl = myUser.avatar;
      this.myUser = myUser;

      // if (myUser) {
      //   this.store.select(ChatState.getChats)
      //   .pipe(
      //     distinctUntilChanged(),
      //     takeUntil(this.destroy$),
      //   ).subscribe((chats: Chat[]) => {
      //     this.chats = chats;
      //     console.log('chats', chats);
      //   });
      // }
    });

    this.chats$.subscribe(chats => {
      const status = this.store.selectSnapshot(ChatState.getStatus);
      if (status === 'success' && chats) {
        this.noOlderChats = chats.length > 0 ? false : true;
      }

      console.log("----------------------------------");
      console.log("Older")
      console.log(chats);
      console.log("status", status);
      console.log("noChatsToday", this.noChatsToday, "noOlderChats", this.noOlderChats);   
    });

    this.chatsToday$.subscribe(chats => {
      const status = this.store.selectSnapshot(ChatState.getStatus);
      if (status === 'success' && chats) {
        this.noChatsToday = chats.length > 0 ? false : true;
      }
      console.log("----------------------------------");
      console.log("Today")
      console.log(chats);
      console.log("status", status);
      console.log("noChatsToday", this.noChatsToday, "noOlderChats", this.noOlderChats);   
    });
  }



  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.complete();
  }

  public onTouchStart(e: TouchEvent, chat: Chat) {
    console.log('touch start');
    this.pressTimer = new Date().getTime();
    
    setTimeout(() => {
        this.onTouchEnd(chat);
    }, 800);
  }

  
  public onTouchEnd(chat: Chat) {
    const pressDuration = new Date().getTime() - this.pressTimer;  // Dauer des Drückens in Millisekunden berechnen
  
    if (pressDuration >= 800 && this.pressTimer > 0) {  // Wenn die Dauer des Drückens größer oder gleich 0,8 Sekunden ist
      console.log('show modal');
      this.store.dispatch(new ChatActions.Select(chat.chatId));

      const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
      const friendId = chat.participantIds.find(id => id !== myUserId);
      if (friendId) {
        this.store.dispatch(new UserActions.SelectFriend({ userId: friendId, friend: null }));
        this.store.dispatch(new ShowDeleteModal)
      }

    }
  
    this.pressTimer = 0;  // Timer zurücksetzen
  }

  public selectChat(chat: Chat) {
    this.store.dispatch(new ChatActions.Select(chat.chatId));
    const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    const friendId = chat.participantIds.find(id => id !== myUserId);
    if (friendId) {
      this.store.dispatch(new UserActions.SelectFriend({ userId: friendId, friend: null }));

      this.store.select(UserState.getSelectedFriend)
      .pipe(
        filter(friend => !!friend),
        takeUntil(this.destroy$)
      ).subscribe(friend => {
        this.router.navigate(['/chat']);
      }
      )
    }
  }

  public toggleFavoritModal() { 
    this.hideFavoriteModal = this.hideFavoriteModal;
  }

  public toggleDeleteModal() {
    this.hideDeleteModal = this.hideDeleteModal;
  }


}


