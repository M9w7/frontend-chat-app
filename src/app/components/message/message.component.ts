import { Component, Input, OnInit } from '@angular/core';
import { MessageHeadComponent } from '../message-head/message-head.component';
import { MessageBodyComponent } from '../message-body/message-body.component';
import { MessageFooterComponent } from '../message-footer/message-footer.component';
import { Message, Messages } from 'src/app/models/message.model';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [MessageHeadComponent, MessageBodyComponent, MessageFooterComponent],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css'
})
export class MessageComponent implements OnInit {
  @Input() messages = [];
  public alignLeft: boolean = true;
  public messageContent!: Messages

  ngOnInit(): void {
      this.loadMessages();
      console.log("messages", this.messageContent)
  }

  private setAlignment(sender_id: string): void {
    if (sender_id === "1") {
      this.alignLeft = true;
    } else {
      this.alignLeft = false;
    }
  }

  private loadMessages(): void {

    this.messageContent = [];

    let message1: Message = {
      message_id: "1",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "image",
      textMessage: "Hallo Moritz 😊",
      imageUrls: null,
      documentUrls: null
    };

    let message2: Message = {
      message_id: "2",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "text",
      textMessage: "I'm working from home today! 😅",
      imageUrls: null,
      documentUrls: null
    };

    let message3: Message = {
      message_id: "3",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "text",
      textMessage: "That's awesome. I think our users will really appreciate the improvements.",
      imageUrls: null,
      documentUrls: null
    };


    this.messageContent.push(message1);
    this.messageContent.push(message2);
    this.messageContent.push(message3);

}
}
