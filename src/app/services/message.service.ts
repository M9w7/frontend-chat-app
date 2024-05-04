import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Message } from '../models/message.model';
import { messagesDemo } from '../data/demo/messages';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor(private httpClient: HttpClient) { }

  demoEndpoint(): Message {
    const newMessage: Message = {
      messageId: "100",
      chatId: "1",
      senderId: "1",
      receiverId: "2",
      timestamp: new Date(),
      type: "text",
      textMessage: "Test für State 🎉",
      imageUrls: [],
      sendingState: "sending"
    }

    return newMessage;
  }

  demoEndpoint2(): Message {
    const newMessage: Message = {
      messageId: "101",
      chatId: "1",
      senderId: "2",
      receiverId: "1",
      timestamp: new Date(),
      type: "text",
      textMessage: "Test für State 2 🎉",
      imageUrls: [],
      sendingState: "sending"
    }

    return newMessage;
  }

  demoDatabase(): Message[] {
    return messagesDemo
  }
}
