// Angular-specific imports
import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';

// External library imports
import { Observable, Subject, filter, takeUntil } from 'rxjs';
import { differenceInMilliseconds } from 'date-fns';

// Models
import { Chat } from 'src/app/models/chat.model';
import { Friend, User } from 'src/app/models/user.model';

// Components
import { DeleteModalComponent } from 'src/app/components/delete-modal/delete-modal.component';
import { FavoriteModalComponent } from 'src/app/components/favorite-modal/favorite-modal.component';
import { OverviewChatComponent } from 'src/app/components/overview-chat/overview-chat.component';
import { OverviewFavoriteComponent } from 'src/app/components/overview-favorit/overview-favorite.component';
import { OverviewFavoriteListComponent } from 'src/app/components/overview-favorite-list/overview-favorite-list.component';
import { OverviewNoChatComponent } from 'src/app/components/overview-no-chat/overview-no-chat.component';
import { OverviewNoOlderChatComponent } from 'src/app/components/overview-no-older-chat/overview-no-older-chat.component';
import { ToastListComponent } from 'src/app/components/toast-list/toast-list.component';

// States and Actions
import { Select, Store } from '@ngxs/store';
import { ChatState } from 'src/app/states/chat/chat.state';
import { ChatActions } from 'src/app/states/chat/chat.actions';
import { ShowDeleteModal } from 'src/app/states/component/component.action';
import { UserState } from 'src/app/states/user/user.state';
import { UserActions } from 'src/app/states/user/user.actions';
import { AppHeaderComponent } from 'src/app/components/app-header/app-header.component';


@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [OverviewFavoriteComponent, OverviewChatComponent, FavoriteModalComponent, OverviewFavoriteListComponent, AsyncPipe, DeleteModalComponent, OverviewNoChatComponent, OverviewNoOlderChatComponent, ToastListComponent, AppHeaderComponent],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css'
})
export class OverviewComponent {

  /**
   * This section is for selecting values from the different state User and Chat.
   * Down below, this values gets subscribed and depending on their values, othre variables get defined.
   * Also they are innjected directly into the html with a async pipe
   */
  // Feching chats from yesterday or older
  @Select(ChatState.getChatsToday) chatsToday$!: Observable<Chat[]>;
  // Fetching chats from today
  @Select(ChatState.getChats) chats$!: Observable<Chat[]>;
  // Getting the current selected friend
  @Select(UserState.getSelectedFriend) selectedFriend$!: Observable<Friend | null>


  // Both values are reacting to state changes, and trigger either showing or hiding the delete and favorite modal.
  public hideFavoriteModal: boolean = true;
  public hideDeleteModal: boolean = true;


  //These values determine, if the Today Section, NoChats Component or NoOlderChat Component is shown
  // They are connected to the state and react to deleting and receiving messages
  public noChatsToday: boolean = false;
  public noOlderChats: boolean = false;

  // Keeps track if the component is no longer needed. Then subscriptions will be removed
  private destroy$: Subject<boolean> = new Subject<boolean>();

  // A Timer to determine, how long a user pressed. This is for the mobile interaction to automatically show the delete modal, when a user presses a certrain amount of time
  private pressTimer: number = 0; 

  
  constructor(private store: Store, private router: Router) { }

  /**
   * Logic that is executed, when the component is initialized
   */
  ngOnInit() {
    // First we make sure, that we have the informations about the logged in user, by fetching it from auth0
    this.store.dispatch(new UserActions.FetchMyUser());

    // After that, we fetch the Chats for the logged in user. Logic to ensure that we successfully fetched the user from auth0 is in the ChatState
    this.store.dispatch(new ChatActions.Get());

    // Subscribe to the older chats observable until the component is destroyed
    // When the chats are fetched successfully, check if the user has older chats or not
    // Based on this, either NoChats Component or NoOlderChats Component is shown or not
    this.chats$
    .pipe(
      takeUntil(this.destroy$)
    )
    .subscribe(chats => {
      const status = this.store.selectSnapshot(ChatState.getStatus);
      console.log("Status", status, "Chats", chats)
      if (status === 'success' && chats) {
        this.noOlderChats = chats.length > 0 ? false : true;
      }
    });

    // Subscribe to the today chats observable until the component is destroyed
    // When the chats are fetched successfully, check if the user has chats from today
    // Based on this, either the today section is shown or not
    this.chatsToday$
    .pipe(
      takeUntil(this.destroy$)
    )
    .subscribe(chats => {
      const status = this.store.selectSnapshot(ChatState.getStatus);
      if (status === 'success' && chats) {
        this.noChatsToday = chats.length > 0 ? false : true;
      }
    });


    /**
     * Look for errors when fetching chats
     * If a error occurs, then set the variables to true, so we get a placeholer
     */
    this.store.select(ChatState.getStatus).pipe(
      filter((status: string) => status === "error"),
      takeUntil(this.destroy$)
    )
    .subscribe(() => {
      this.noOlderChats = true
      this.noChatsToday = true
    })
  }


  /**
   * When the component is no longer shown, remove the subscripton for the states
   */
  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.complete();
  }

  /**
   * This function keeps track, on when the user started to touch a chat.
   * If the user presses the chat for 800ms it automatically calls the onTouchend function to display the deleteModal
   * @param chat Pass in the touched chat as a chat object
   */
  public onTouchStart(chat: Chat) {
    console.log('touch start');
    this.pressTimer = new Date().getTime();
    
    setTimeout(() => {
        this.onTouchEnd(chat);
    }, 800);
  }

  /**
   * When the user stops to touch the chat, or the function get's called from onTouchStart, it decides on the duration of the press, to either show the delete modal or not.
   * If the user pressed for more than 800ms, the delete modal will be shown 
  * @param chat Pass in the touched chat as chat Object
   */
  public onTouchEnd(chat: Chat) {
    const pressDuration = differenceInMilliseconds(new Date(), new Date(this.pressTimer));  // Calculate how long the user pressed the chat
    if (pressDuration >= 800 && this.pressTimer > 0) {                                      // Show modal, if the user pressed for 800ms or more
      this.store.dispatch(new ChatActions.Select(chat.chatId));                             // Dispatch the pressed chat as selected

      const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
      const friendId = chat.participantIds.find(id => id !== myUserId);
      if (friendId) {
        this.store.dispatch(new UserActions.SelectFriend({ userId: friendId, friend: null }));  // Select the friend of the touched chat for displaying him in the deleteModal
        this.store.dispatch(new ShowDeleteModal)                                                // Show the delete modal
      }

    }
  
    this.pressTimer = 0;  // Reset the timer for a new touch interaction
  }

  /**
   * This function is bound to the html via (click) event.
   * It is responsible for dispatching the selected chat to the state and navigat the user to /chat
   * @param chat Pass in the selected chat as a chat object
   */
  public selectChat(chat: Chat) {
    this.store.dispatch(new ChatActions.Select(chat.chatId));
    const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    const friendId = chat.participantIds.find(id => id !== myUserId);
    if (friendId) {
      this.store.dispatch(new UserActions.SelectFriend({ userId: friendId, friend: null }));

      // Additional logic to prevent errors
      // We subscribe to the selected friend from our state and double check if the selected friend is found.
      // Only when we found a user, we will navigate to the corresponding chat. 
      // Else there will be no redirect
      this.selectedFriend$
      .pipe(
        filter(friend => !!friend),
        takeUntil(this.destroy$)
      ).subscribe(() => {
        this.router.navigate(['/chat']);
      }
      )
    }
  }
}


