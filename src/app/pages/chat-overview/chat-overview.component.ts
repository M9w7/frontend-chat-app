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

// import { FavoritModalComponent } from 'src/app/components/favorite-modal/favorite-modal.component';
// import { DragDropModule } from '@angular/cdk/drag-drop';


@Component({
  selector: 'app-chat-overview',
  standalone: true,
  imports: [OverviewHeaderComponent, OverviewFavoriteComponent, OverviewChatComponent, FavoriteModalComponent, OverviewFavoriteListComponent, AsyncPipe],
  templateUrl: './chat-overview.component.html',
  styleUrl: './chat-overview.component.css'
})
export class ChatOverviewComponent {

  @Select(MessageState.getAllMessages) messageGroups$: Observable<{[groupId: string]: MessageGroup}> | undefined;
  @Select(UserState.getMyFavorites) favoriteList$: Observable<Friend[]> | undefined;
  @Select(UserState.getMyFriends)friends$!: Observable<Friend[]>;
  @Select(UserState.getMyUser) myUser$!: Observable<User>;
  // @Select(UserState.getFavoriteList) favoriteList$!: Observable<Friend[]>;
  @Select(ChatState.getChats) chats$!: Observable<Chat[]>;


  public userName: string = "";
  public avatarUrl: string = "";
  public favoritList: Friend[] = [];
  public chats: Chat[] = [];
  public hideDeleteZone: boolean = true;
  public hideFavoriteModal: boolean = true;
  public placeholderFavorit = {userId: "", userName: "placeholder", avatar: "", status: ""}

  private destroy$: Subject<boolean> = new Subject<boolean>();
  private myUser: User = {} as User;
  private favoritSortable: Sortable | null = null;
  private deleteZoneSortable: Sortable | null = null;


  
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

      if (myUser) {
        console.log("Fetching Chats")
        this.store.select(ChatState.getChats)
        .pipe(
          distinctUntilChanged(),
          takeUntil(this.destroy$),
        ).subscribe((chats: Chat[]) => {
          this.chats = chats;
        });
      }
    });




  }

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.complete();
  }

  public selectChat(chat: Chat) {
    console.log("Selecting Chat", chat)
    this.store.dispatch(new ChatActions.Select(chat.chatId));

    const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    const friendId = chat.participantIds.find(id => id !== myUserId);
    if (friendId) {
      this.store.dispatch(new UserActions.SelectFriend(friendId));
    }
    this.router.navigate(['/chat']);
  }

  public toggleFavoritModal() { 
    this.hideFavoriteModal = this.hideFavoriteModal;
  }
}


