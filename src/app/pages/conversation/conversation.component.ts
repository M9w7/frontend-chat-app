import { Component } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { MessageDocumentComponent } from 'src/app/components/message-document/message-document.component';
import { MessageImageGalleryComponent } from 'src/app/components/message-image-gallery/message-image-gallery.component';
import { MessageImageComponent } from 'src/app/components/message-image/message-image.component';
import { MessageTextComponent } from 'src/app/components/message-text/message-text.component';
import { MessageComponent } from 'src/app/components/message/message.component';
import { MessageGroup, MessageState } from 'src/app/states/message/message.state';
import { of } from 'rxjs';
import { Message } from 'src/app/models/message.model';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [AsyncPipe, DatePipe, MessageTextComponent, MessageImageComponent, MessageImageGalleryComponent, MessageDocumentComponent, MessageComponent],
  templateUrl: './conversation.component.html',
  styleUrl: './conversation.component.css'
})

export class ConversationComponent {

  @Select(MessageState.getAllMessages) messageGroups$: Observable<MessageGroup[]> | undefined;

  public messages: Message[] = [];
  
  constructor(private store: Store) { 
    this.messageGroups$?.subscribe((messageGroups: MessageGroup[]) => {

      console.log("messageGroup:", messageGroups);
    })

  }

}

