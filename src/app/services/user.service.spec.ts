import { Chat, Chats } from '../models/chat.model';
import fs from 'fs';
import path from 'path';

export class ChatService {
  private readonly CHATS_FILE = path.resolve(__dirname, 'chats.json');

  async getChats(): Promise<Chats> {
    const data = await fs.promises.readFile(this.CHATS_FILE, 'utf-8');
    return JSON.parse(data);
  }
}