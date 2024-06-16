import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Message } from '../models/message.model';
import { messagesDemo } from '../data/demo/messages';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private apiUrl = `${environment.backendUrl}/api/messages`;

  constructor(private httpClient: HttpClient) { }

  async getChatMessages(chatId: string): Promise<Message[]> {
    const myHeaders = new Headers();
    myHeaders.append("accept", "application/json");

    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
    };

    const response = await fetch(`${this.apiUrl}/${chatId}`, requestOptions);
    if (!response.ok) {
      throw new Error('Failed to fetch user chats');
    }
    return await response.json();
  }

}
