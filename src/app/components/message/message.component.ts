import { Component, Input, OnInit, inject } from '@angular/core';
import { MessageHeadComponent } from '../message-head/message-head.component';
import { MessageBodyComponent } from '../message-body/message-body.component';
import { MessageFooterComponent } from '../message-footer/message-footer.component';
import { Message, Messages } from 'src/app/models/message.model';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { MessageGroup, MessageState, MessageStateModel } from 'src/app/states/message/message.state';
import { MessageImageComponent } from '../message-image/message-image.component';
import { DatePipe } from '@angular/common';
import { MessageImageGalleryComponent } from '../message-image-gallery/message-image-gallery.component';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [DatePipe, MessageHeadComponent, MessageBodyComponent, MessageFooterComponent, MessageImageComponent, MessageImageGalleryComponent],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css'
})
export class MessageComponent implements OnInit {

  @Input() GroupId: string = "";
  public groupId: string = "";
  public msgId: string = "";
  public messageGroup: MessageGroup = {} as MessageGroup;
  public messages: Message[] = [];

  constructor(private store: Store) {
   }

  ngOnInit(): void {
    this.groupId = this.GroupId
    // this.msgId = this.MsgId
    // this.message = this.store.selectSnapshot(MessageState.getMessageById)(this.msgId, this.groupId) as Message

    this.messageGroup = this.store.selectSnapshot(MessageState.getMessageGroupById)(this.groupId) as MessageGroup
    this.messages = this.messageGroup.messages

    console.log("Message_Component groupId:", this.groupId);
    console.log("Message_Component msgId:", this.msgId);
    console.log("Message_Component messageGroup:", this.messageGroup);
    console.log("Message_Component messages:", this.messages);
  }
}

