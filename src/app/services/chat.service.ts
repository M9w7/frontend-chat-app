import { Injectable } from '@angular/core';
import { Chat, Chats } from '../models/chat.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private readonly CHATS_URL = '/Users/ericbernet/Desktop/01_Studium/01_HDM/01_Vorlesungen/07_Semester/MWA/Community/Frontend/src/app/data/demo/chats.json'; // Aktualisieren Sie diesen Pfad entsprechend

  constructor(private http: HttpClient) { }

  getChats(): Chats {
    const data = this.http.get<Chats>(this.CHATS_URL)
    return data;
  }

/*   async createChat(chat: Chat): Promise<Chat> {
    const chats = await this.getChats();
    chats.chats.push(chat);
    await fs.promises.writeFile(this.CHATS_FILE, JSON.stringify(chats));
    return chat;
  }

  async updateChat(chat_id: string, updatedChat: Chat): Promise<Chat | null> {
    const chats = await this.getChats();
    const chatIndex = chats.chats.findIndex((chat: Chat)  => chat.chat_id === chat_id);
    if (chatIndex === -1) return null;
    chats.chats[chatIndex] = updatedChat;
    await fs.promises.writeFile(this.CHATS_FILE, JSON.stringify(chats));
    return updatedChat;
  }

  async deleteChat(chat_id: string): Promise<boolean> {
    const chats = await this.getChats();
    const chatIndex = chats.chats.findIndex((chat: Chat) => chat.chat_id === chat_id);
    if (chatIndex === -1) return false;
    chats.chats.splice(chatIndex, 1);
    await fs.promises.writeFile(this.CHATS_FILE, JSON.stringify(chats));
    return true;
  } */
}
