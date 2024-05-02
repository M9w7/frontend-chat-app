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
  
  // @ViewChild('.lastMessage', { static: false }) lastMessage: ElementRef | undefined;

  public messageGroups: MessageGroup[] = [];
  public lastMessageId: string = "";

  constructor(private store: Store) { 
    this.messageGroups$?.subscribe((messageGroups: { [groupId: string]: MessageGroup }) => {
      this.messageGroups = Object.values(messageGroups);
    });
  }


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
        else {
          this.scrollToLastMessage("smooth");
        }
        this.previousLastMessageId = lastMessageId;
      });
    }
  


  scrollToLastMessage(animation: "instant" | "smooth"): void {
    setTimeout(() => {
      const lastMessageElement = document.querySelector(`div[msgid="${this.lastMessageId}"]`);
      lastMessageElement?.scrollIntoView({ behavior: animation });
  }, 20)
  }

  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

}

