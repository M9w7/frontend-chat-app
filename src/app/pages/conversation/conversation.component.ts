import { Component, ElementRef, ViewChild } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, takeUntil } from 'rxjs';
import { MessageDocumentComponent } from 'src/app/components/message-document/message-document.component';
import { MessageImageGalleryComponent } from 'src/app/components/message-image-gallery/message-image-gallery.component';
import { MessageImageComponent } from 'src/app/components/message-image/message-image.component';
import { MessageTextComponent } from 'src/app/components/message-text/message-text.component';
import { MessageComponent } from 'src/app/components/message/message.component';
import { MessageState } from 'src/app/states/message/message.state';
import { of } from 'rxjs';
import { Message, MessageGroup } from 'src/app/models/message.model';
import { AsyncPipe, DatePipe } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [AsyncPipe, DatePipe, MessageTextComponent, MessageImageComponent, MessageImageGalleryComponent, MessageDocumentComponent, MessageComponent],
  templateUrl: './conversation.component.html',
  styleUrl: './conversation.component.css'
})

export class ConversationComponent {

  @Select(MessageState.getAllMessages) messageGroups$: Observable<{ [groupId: string]: MessageGroup }> | undefined;

  private destroy$: Subject<boolean> = new Subject<boolean>();
  private previousLastMessageId: string = "";
  private button: any;
  private height: number = 0;

  public messageGroups: MessageGroup[] = [];
  public lastMessageId: string = "";
  public showScrollButton: boolean = false;


  constructor(private store: Store) { 
    this.messageGroups$?.subscribe((messageGroups: { [groupId: string]: MessageGroup }) => {
      this.messageGroups = Object.values(messageGroups);
    });
  }

/**
 * This is the init function to add Eventlistener for scrolling and clicking to scroll down to the last message.
 */
  ngOnInit(): void {  
    window.addEventListener('scroll', this.handleScroll.bind(this));
    this.button = document.querySelector(".scrollButton");
    this.button.addEventListener('click', this.scrollToLastMessage.bind(this, "smooth"));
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



}

