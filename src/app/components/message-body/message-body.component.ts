import { Component, Input, OnInit } from '@angular/core';
import { MessageImageComponent } from '../message-image/message-image.component';
import { Store } from '@ngxs/store';
import { Message } from 'src/app/models/message.model';
import { MessageState } from 'src/app/states/message/message.state';

@Component({
  selector: 'app-message-body',
  standalone: true,
  imports: [MessageImageComponent],
  templateUrl: './message-body.component.html',
  styleUrl: './message-body.component.css'
})
export class MessageBodyComponent implements OnInit {

  public message!: Message;
  @Input() MsgId: string = "";
  @Input() GroupId: string = "";
  public msgId: string;
  public groupId: string;

  constructor(private store: Store) {
    this.msgId = this.MsgId;
    this.groupId = this.GroupId;
    // this.message = this.store.selectSnapshot(MessageState.getMessageById)(this.msgId, this.groupId) as Message
   }


  ngOnInit() {


    console.log("Message_Body groupId", this.groupId);
    console.log("Message_Body msgId", this.msgId);
    console.log("Message_Body message:", this.message);
  }
}
