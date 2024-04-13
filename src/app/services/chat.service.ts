import { Injectable } from '@angular/core';
import { Chat, Chats } from '../models/chat.model';
import fs from 'fs';
import path from 'path';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  constructor() { }

  private readonly CHATS_FILE = path.resolve(__dirname, 'chats.json');

  async getChats(): Promise<Chats> {
    const data = await fs.promises.readFile(this.CHATS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  async createChat(chat: Chat): Promise<Chat> {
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
  }
}
