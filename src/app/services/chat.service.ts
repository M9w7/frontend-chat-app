import { Injectable } from '@angular/core';
import { Chat, Chats } from '../models/chat.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '@environments/environment';
import { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private apiUrl = `${environment.backendUrl}/api/chats`;

  async createChat(chat: Chat): Promise<Chat> {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const requestOptions: RequestInit = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(chat),
    };

    const response = await fetch(this.apiUrl, requestOptions);
    if (!response.ok) {
      throw new Error('Failed to create chat');
    }
    return await response.json();
  }

  async getUserChats(userId: string): Promise<Chat[]> {
    const myHeaders = new Headers();
    myHeaders.append("accept", "application/json");

    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
    };

    const response = await fetch(`${this.apiUrl}/${userId}`, requestOptions);
    if (!response.ok) {
      throw new Error('Failed to fetch user chats');
    }
    return await response.json();
  }

async getChatsToday(userId: string): Promise<Chat[]> {
  const myHeaders = new Headers();
  myHeaders.append("accept", "application/json");

  const requestOptions: RequestInit = {
    method: "GET",
    headers: myHeaders,
  };

  try {
    const response = await fetch(`${this.apiUrl}/today/${userId}`, requestOptions);
    if (response.status === 204) {
      return [];
    } else if (!response.ok) {
      throw new Error('Failed to fetch today chats');
    }
    return await response.json();
  } catch (error) {
    console.error('An unexpected error occurred:', error);
    throw new Error('Failed to fetch chats today');
  }
}

  async getOlderChats(userId: string): Promise<Chat[]> {
    const myHeaders = new Headers();
    myHeaders.append("accept", "application/json");

    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
    };

    try {
      const response = await fetch(`${this.apiUrl}/not-today/${userId}`, requestOptions);
      if (response.status === 204) {
        return [];
      } else if (!response.ok) {
        throw new Error('Failed to fetch older chats');
      }
      return await response.json();
    } catch (error) {
      console.error('An unexpected error occurred:', error);
      throw new Error('Failed to fetch chats today');
    }
  }

  async updateLastMessage(chatId: string, lastMessage: Message): Promise<Chat> {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const requestOptions: RequestInit = {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({ lastMessage }),
    };

    const response = await fetch(`${this.apiUrl}/update-last-message/${chatId}`, requestOptions);
    if (!response.ok) {
      throw new Error('Failed to update last message');
    }
    const data = await response.json();
    return data as Chat; 
  }

  async deleteChat(chatId: string): Promise<void> {
    const myHeaders = new Headers();
    myHeaders.append("accept", "*/*");

    const requestOptions: RequestInit = {
      method: "DELETE",
      headers: myHeaders,
    };

    const response = await fetch(`${this.apiUrl}/${chatId}`, requestOptions);
    if (!response.ok) {
      throw new Error('Failed to delete chat');
    }
  }
}


  /*
  private apiUrl = 'http://localhost:3000/api/chats';

  constructor(private http: HttpClient) { }

    getChats(userId: User): Chats{
      return (chatData as any).default; // Lade die Daten aus der JSON-Datei
    }

  createChat(user: User, newChat: Chat): Chats {
    this.getChats(user).chats.push(newChat);
    return this.getChats(user);
  }

  updateChat(user: User, chatId: string, updatedChat: Chat): Chats {
    
    return chats;
  }
  
  deleteChat(user: User, chatId: string): Chats {
    const chats = this.getChats(user);
    const chatIndex = chats.chats.findIndex((chat: Chat) => chat.chatId === chatId);
    if (chatIndex === -1) return chats;
    chats.chats.splice(chatIndex, 1);
    return chats;
  }


  async demoEndpointChats(userId: string) : Promise<Chat[]> {
    const myHeaders = new Headers();
    myHeaders.append("accept", "application/json");
  
    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow" as RequestRedirect | undefined
    };

    const response = await fetch(`http://localhost:3000/api/chats/${userId}`, requestOptions);
    const data = await response.json();
    return data;
  }


  // getChats(): Chats {
  //   const data = this.http.get<Chats>(this.CHATS_URL)
  //   return data;
  // }

/*   async createChat(chat: Chat): Promise<Chat> {
    const chats = await this.getChats();
    chats.chats.push(chat);
    await fs.promises.writeFile(this.CHATS_FILE, JSON.stringify(chats));
    return chat;
  }

  async updateChat(chatId: string, updatedChat: Chat): Promise<Chat | null> {
    const chats = await this.getChats();
    const chatIndex = chats.chats.findIndex((chat: Chat)  => chat.chatId === chatId);
    if (chatIndex === -1) return null;
    chats.chats[chatIndex] = updatedChat;
    await fs.promises.writeFile(this.CHATS_FILE, JSON.stringify(chats));
    return updatedChat;
  }

  async deleteChat(chatId: string): Promise<boolean> {
    const chats = await this.getChats();
    const chatIndex = chats.chats.findIndex((chat: Chat) => chat.chatId === chatId);
    if (chatIndex === -1) return false;
    chats.chats.splice(chatIndex, 1);
    await fs.promises.writeFile(this.CHATS_FILE, JSON.stringify(chats));
    return true;
  } */

