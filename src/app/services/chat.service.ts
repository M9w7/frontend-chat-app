import { Injectable } from '@angular/core';
import { Chat, Chats } from '../models/chat.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { chatData } from '../data/demo/chats';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  constructor(private http: HttpClient) { }

  getChats(userId: User): Chats{
    return (chatData as any).default; // Lade die Daten aus der JSON-Datei
  }

  createChat(user: User, newChat: Chat): Chats {
    this.getChats(user).chats.push(newChat);
    return this.getChats(user);
  }

  updateChat(user: User, chatId: string, updatedChat: Chat): Chats {
    const chats = this.getChats(user);
    const chatIndex = chats.chats.findIndex((chat: Chat) => chat.chatId === chatId);
    if (chatIndex === -1) return chats;
    chats.chats[chatIndex] = updatedChat;
    return chats;
  }
  
  deleteChat(user: User, chatId: string): Chats {
    const chats = this.getChats(user);
    const chatIndex = chats.chats.findIndex((chat: Chat) => chat.chatId === chatId);
    if (chatIndex === -1) return chats;
    chats.chats.splice(chatIndex, 1);
    return chats;
  }


  demoEndpointChats() : Chat[] {
    return chatData;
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
}
