import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, takeUntil } from 'rxjs';
import { MessageImageComponent } from 'src/app/components/message-image/message-image.component';
import { MessageComponent } from 'src/app/components/message/message.component';
import { MessageState } from 'src/app/states/message/message.state';
import { Message, MessageGroup } from 'src/app/models/message.model';
import { AsyncPipe, CommonModule, DatePipe } from '@angular/common';
import { filter } from 'rxjs/operators';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { AvatarComponent } from 'src/app/components/avatar/avatar.component';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { PickerComponent } from '@ctrl/ngx-emoji-mart';
import { BackButtonComponent } from 'src/app/components/back-button/back-button.component';
import { UserState } from 'src/app/states/user/user.state';
import { Friend, User } from 'src/app/models/user.model';
import { ChatState } from 'src/app/states/chat/chat.state';
import { Socket } from 'socket.io-client';
import { ChatEventActions, MessageEventActions, SocketActions } from 'src/app/states/socket/socket.actions';
import { MessageEvent } from 'src/app/states/socket/socket.state';
import { SocketService } from 'src/app/services/socket.service';
import { Router } from '@angular/router';
import { MessageActions } from 'src/app/states/message/message.actions';
import { MessageStartConversationComponent } from 'src/app/components/message-start-conversation/message-start-conversation.component';
// import { User } from '@auth0/auth0-angular';
import { Chat } from 'src/app/models/chat.model';
import { Chats } from 'src/app/states/chat/chat.actions';
import { UserActions } from 'src/app/states/user/user.actions';
import { set } from 'lodash';
import { ToastListComponent } from 'src/app/components/toast-list/toast-list.component';
import { add, differenceInDays, format, isToday, isYesterday } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import { AppHeaderComponent } from 'src/app/components/app-header/app-header.component';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [AsyncPipe, DatePipe, MessageImageComponent, MessageComponent, UniversalBackbuttonComponent, AvatarComponent, ReactiveFormsModule, PickerComponent, CommonModule, BackButtonComponent, MessageStartConversationComponent, ToastListComponent, AppHeaderComponent],
  templateUrl: './conversation.component.html',
  styleUrl: './conversation.component.css'
})

export class ConversationComponent {

  @Select(MessageState.getAllMessages) messageGroups$: Observable<{ [groupId: string]: MessageGroup }> | undefined;

  private destroy$: Subject<boolean> = new Subject<boolean>();
  private previousLastMessageId: string = "";
  private scrollButton: any;
  private sendButton: any;
  private height: number = 0;
  public friend: Friend = {} as Friend;
  public isNewConversation: boolean = false

  public showEmojis = false;
  public messageGroups: MessageGroup[] = [];
  public lastMessageId: string = "";
  public showScrollButton: boolean = false;
  public username = "";
  public avatarUrl = "";
  private marginEmoji = 48;
  public emojiPosition = `bottom-[48px]`;


  constructor(private router: Router, private store: Store, private fb: FormBuilder, private socketService: SocketService) { 
    this.messageGroups$?.subscribe((messageGroups: { [groupId: string]: MessageGroup }) => {
      this.messageGroups = Object.values(messageGroups);
    });
  }

  messageForm: FormGroup = this.fb.group({
    message: ['', Validators.required]
  });

/**
 * This is the init function to add Eventlistener for scrolling and clicking to scroll down to the last message.
 */
  ngOnInit(): void {  
    console.log("New Conversation Init ?", this.isNewConversation)
    this.friend = this.store.selectSnapshot(UserState.getSelectedFriend) || {} as Friend;
    if (!this.friend.userId) {
      this.router.navigate(['/overview']);
    }
    this.username = this.friend.username;

    this.store.select(UserState.getMyUserStatus).subscribe((status: string) => {
      if (status === 'success') {
        const selectChat = this.store.selectSnapshot(ChatState.getSelectedChat);
        if (selectChat) {
          this.store.dispatch(new MessageActions.Get(selectChat.chatId))
        } else {
          this.isNewConversation = true
          this.store.dispatch(new MessageActions.Clear)
        }
      }
    });

    window.addEventListener('scroll', this.handleScroll.bind(this));
    this.scrollButton = document.querySelector(".scrollButton");
    this.scrollButton.addEventListener('click', this.scrollToLastMessage.bind(this, "smooth"));
    this.sendButton = document.querySelector(".sendButton");
    this.sendButton.addEventListener('click', this.sendMessage.bind(this));
  }


  /**
   * This function is called after Angular has fully initialized the component's view.
   * It subscribes to the last message id in the store and inits the scroll animation to the last message if a new message is received.
   * It is responsble to decide whether to scroll to the last message instantly or smoothly, depending on whether the chat was just opened or is in a longer session with new messages.
   */
  ngAfterViewChecked(): void {
    // Promise.resolve().then(() => {
    this.store.select(MessageState.getLastMessageId)
      .pipe(
        distinctUntilChanged(),
        takeUntil(this.destroy$),
        filter((lastMessageId: string) => lastMessageId !== this.previousLastMessageId)
      )
      .subscribe((lastMessageId: string) => {
        this.lastMessageId = lastMessageId;
        if (!this.previousLastMessageId) {
          this.scrollToLastMessage("instant");
        }
        else if (!this.showScrollButton){
          this.scrollToLastMessage("smooth");
        }
        this.previousLastMessageId = lastMessageId;
      });
    // });
    }

  /**
   * This function is called when the component is destroyed.
   * It unsubscribes from all observables.
   */
  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
    this.store.dispatch(new MessageActions.Clear)
    this.store.dispatch(new Chats.Clear)
    this.store.dispatch(new UserActions.ClearSelectedFriend)
  }

  /**
   * This function is called when the user scrolls.
   * It checks if the user scrolled up with a certain threshold.
   * If thats the case, then the button to scroll to the last message is shown.
   * Else it is hidden.
   */
  handleScroll(): void {
    // Check if the user scrolled to the top
    if (this.height === 0) {
      this.height = window.scrollY
    }

    if (window.scrollY < this.height - 50) {
      this.showScrollButton = true;
    } else {
      this.showScrollButton = false;
    }
  }

  /**
   * This function works as animation to automatically scroll to the last message.
   * Depending on whenter the chat is opened -> the scroll is instant.
   * If a new message is received and the chat is opened -> the scroll is smooth.
   * @param animation - The type of animation to use when scrolling to the last message
   */
  scrollToLastMessage(animation: "instant" | "smooth"): void {
    setTimeout(() => {
      const lastMessageElement = document.querySelector(`div[msgid="${this.lastMessageId}"]`);
      lastMessageElement?.scrollIntoView({ behavior: animation });
      // console.log("scrolling to last message", this.lastMessageId)
  }, 50)
    if (window.scrollY > this.height) {
      this.height = window.scrollY
    }
  }

  getBadgeText(timestamp: Date): string {
    const date = timestamp;

    if (isToday(date)) {
      return 'Today';
    } else {
      const diffInDays = differenceInDays(new Date(), date);
      if (diffInDays > 1 && diffInDays < 7) {
        return format(date, 'EEEE', { locale: enUS });
      } else {
        return format(date, 'MMM dd, yyyy', { locale: enUS });
      }
    }
  }

  previousDate: string = '';

  shouldDisplayBadge(timestamp: Date, previousGroup: MessageGroup | null | undefined): boolean {
    const date = new Date(timestamp);
    const previousDate = previousGroup ? new Date(previousGroup.endTimestamp) : null;

    const shouldDisplay = !previousDate || date.toDateString() !== previousDate.toDateString();
    return shouldDisplay;
  }


  sendMessage(): void {
    try {
      console.log(this.messageForm.get('message')?.status)
      if (this.messageForm.get('message')?.status === 'INVALID') {
        return;
      }
      const selectedChat = this.store.selectSnapshot(ChatState.getSelectedChat);
      const myUser = this.store.selectSnapshot(UserState.getMyUser);
      const myId = myUser.userId;
      const receiverId = this.store.selectSnapshot(UserState.getSelectedFriend)?.userId;
  
      const text = this.messageForm.get('message')?.value;
  
      let newMessage: Message = {
        messageId: this.socketService.getMessageId(this.socketService.getSenderId(), receiverId!),
        chatId: selectedChat?.chatId ? selectedChat?.chatId : `chat_${myId}_${receiverId}`,
        senderId: myId,
        receiverId: receiverId!,
        timestamp: new Date(),
        type: 'text',
        content: text,
        imageUrls: [],
        sendingState: 'sending'
      };
  
  
      // if (this.isNewConversation) {
      //   const newChat: Chat = {
      //     chatId: `chat_${myId}_${receiverId}`,
      //     participantIds: [myId, receiverId!],
      //     lastMessage: newMessage,
      //   }
      //   this.store.dispatch(new ChatEventActions.Create(newChat)) 
      // }
  
      console.log("Sending:", newMessage)
      this.store.dispatch(new MessageEventActions.Sending(newMessage));

      if (this.isNewConversation) {
        const myUser: User = this.store.selectSnapshot(UserState.getMyUser);
        const updatedUser: User = {...myUser, friends: [...myUser.friends, receiverId!]}
        this.store.dispatch(new UserActions.UpdateMyUser(updatedUser))
        this.store.dispatch(new UserActions.AddFriend(receiverId!))
      }
      this.isNewConversation = false
    } catch {
      if (this.isNewConversation) {
        console.error("Failed to create the new chat")
      } else {
        console.error("Failed to send the message")
      }
    }
    
    this.messageForm.reset();
    this.setTextAreaHeight();
  }

  public toggleEmojis() {
    this.showEmojis = !this.showEmojis;
    console.log(this.showEmojis);
  }

  addEmoji(event: any) {
    const emojiObj = event.emoji;
    const emoji = emojiObj.native;
    this.messageForm.get('message')?.setValue(this.messageForm.get('message')?.value + " " + emoji + " ");
  }

  setTextAreaHeight() {
    const textarea = document.querySelector(".textInput") as HTMLTextAreaElement;
    textarea.style.height = ""; /* Reset the height*/
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
    this.emojiPosition = `bottom-[${this.marginEmoji + textarea.scrollHeight}px]`;
  }


}


