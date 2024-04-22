import { Message } from './message.model';

export interface Chat {
    chatId: string;
    participant_ids: string[];
    lastMessage: Message;
    newMessageReceived: boolean;
  }

export interface Chats {
    chats: Chat[];
  }