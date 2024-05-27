import { Component, ElementRef, ViewChild } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, takeUntil } from 'rxjs';
import { MessageImageComponent } from 'src/app/components/message-image/message-image.component';
import { MessageComponent } from 'src/app/components/message/message.component';
import { MessageState } from 'src/app/states/message/message.state';
import { Message, MessageGroup } from 'src/app/models/message.model';
import { AsyncPipe, CommonModule, DatePipe } from '@angular/common';
import { filter } from 'rxjs/operators';
import { LoadMessagesFromDatabase, MessageStream } from 'src/app/states/message/message.actions';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { AvatarComponent } from 'src/app/components/avatar/avatar.component';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { PickerComponent } from '@ctrl/ngx-emoji-mart';
import { BackButtonComponent } from 'src/app/components/back-button/back-button.component';
import { UserState } from 'src/app/states/user/user.state';
import { Friend } from 'src/app/models/user.model';
import { ChatState } from 'src/app/states/chat/chat.state';
import { Socket } from 'socket.io-client';
import { MessageEventActions, SocketActions } from 'src/app/states/socket/socket.actions';
import { MessageEvent } from 'src/app/states/socket/socket.state';
import { SocketService } from 'src/app/services/socket.service';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [AsyncPipe, DatePipe, MessageImageComponent, MessageComponent, UniversalBackbuttonComponent, AvatarComponent, ReactiveFormsModule, PickerComponent, CommonModule, BackButtonComponent],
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

  public showEmojis = false;
  public messageGroups: MessageGroup[] = [];
  public lastMessageId: string = "";
  public showScrollButton: boolean = false;
  public userName = "";
  public avatarUrl = "";
  private marginEmoji = 48;
  public emojiPosition = `bottom-[48px]`;


  constructor(private store: Store, private fb: FormBuilder, private socketService: SocketService) { 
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
    this.friend = this.store.selectSnapshot(UserState.getSelectedFriend) || {} as Friend;
    this.userName = this.friend.userName;

    this.store.select(UserState.getMyUserStatus).subscribe((status: string) => {
      if (status === 'success') {
        this.store.dispatch(new LoadMessagesFromDatabase(1))
        this.store.dispatch(new MessageStream)
      }
    });

    window.addEventListener('scroll', this.handleScroll.bind(this));
    this.scrollButton = document.querySelector(".scrollButton");
    this.scrollButton.addEventListener('click', this.scrollToLastMessage.bind(this, "smooth"));
    this.sendButton = document.querySelector(".sendButton");
    this.sendButton.addEventListener('click', this.sendMessage.bind(this));

    // const heightLimit = 200;
    // const textarea = document.querySelector(".messageInput") as HTMLTextAreaElement;
    // if (textarea) {      
    //   textarea.oninput = function() {
    //     textarea.style.height = ""; /* Reset the height*/
    //     textarea.style.height = Math.min(textarea.scrollHeight, heightLimit) + "px";
    //     console.log(textarea.scrollHeight, heightLimit)
    //   };
    // }

  }


  /**
   * This function is called after Angular has fully initialized the component's view.
   * It subscribes to the last message id in the store and inits the scroll animation to the last message if a new message is received.
   * It is responsble to decide whether to scroll to the last message instantly or smoothly, depending on whether the chat was just opened or is in a longer session with new messages.
   */
  ngAfterViewChecked(): void {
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
    }

  /**
   * This function is called when the component is destroyed.
   * It unsubscribes from all observables.
   */
  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  /**
   * This function is called when the user scrolls.
   * It checks if the user scrolled up with a certain threshold.
   * If thats the case, then the button to scroll to the last message is shown.
   * Else it is hidden.
   */
  handleScroll(): void {
    // Check if the user scrolled to the top
    if (window.scrollY < this.height - 50) {
      this.showScrollButton = true;
    } else {
      this.showScrollButton = false;
    }
    // console.log("scrolling", window.scrollY, this.height, this.showScrollButton)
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
      console.log("scrolling to last message", this.lastMessageId)
  }, 20)
    if (window.scrollY > this.height) {
      this.height = window.scrollY
    }
  }

  getBadgeText(timestamp: Date): string {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
  
    if (date.toDateString() === today.toDateString()) {
      return 'Heute';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Gestern';
    } else {
      return date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
    }
  }

  previousDate: string = '';

  shouldDisplayBadge(timestamp: Date): boolean {
    const date = new Date(timestamp).toDateString();
    if (date !== this.previousDate) {
      this.previousDate = date;
      return true;
    }
    return false;
  }

  sendMessage(): void {
    console.log(this.messageForm.get('message')?.status)
    if (this.messageForm.get('message')?.status === 'INVALID') {
      return;
    }
    const selectedChat = this.store.selectSnapshot(ChatState.getSelectedChat);
    const myId = this.store.selectSnapshot(UserState.getMyUser).userId;
    const receiverId = this.store.selectSnapshot(UserState.getSelectedFriend)?.userId;

    if (selectedChat && myId && receiverId) {
      const text = this.messageForm.get('message')?.value;
      let newMessage: Message = {
        // messageId: selectedChat.chatId + "-" + myId + "-" + new Date().getTime(),
        messageId: this.socketService.getMessageId(this.socketService.getSenderId(), receiverId),
        chatId: 'chat_1',
        senderId: myId,
        receiverId: receiverId,
        // receiverId: myId,
        timestamp: new Date(),
        type: 'text',
        textMessage: text,
        imageUrls: [],
        sendingState: 'sending'
      };

      // const recipientId: string = "google-oauth2|109787891383526562316"
      // const chatId: string = "60f3b3b3b3b3b3b3b3b3b3b3";

      // let newMessage: Message = {
      //   messageId: this.socketService.getMessageId(this.socketService.getSenderId(), recipientId),
      //   chatId: chatId,
      //   senderId: this.socketService.getSenderId(),
      //   receiverId: recipientId,
      //   timestamp: this.socketService.getTimestamp(),
      //   type: 'text',
      //   textMessage: text,
      //   imageUrls: [],
      //   sendingState: 'sent'
      // };

      // let messageEvent: MessageEvent = {
      //   type: "sending",
      //   message: newMessage,
      //   error: null
      // }

      // console.log(messageEvent);
      // this.store.dispatch(new SocketActions.Message(messageEvent));
      this.store.dispatch(new MessageEventActions.Sending(newMessage));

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


