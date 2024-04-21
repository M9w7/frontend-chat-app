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
      message_id: "4",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "text",
      textMessage: "Test für State 🎉",
      imageUrls: null,
      documentUrls: null
    }

    return newMessage;
  }

  demoDatabase(): Message[] {
    return messagesDemo
  }
}
