import { Message } from './message.model';

export interface Chat {
    chat_id: string;
    participant_ids: string[];
    lastMessage: Message | null;
    newMessageReceived: boolean;
  }

export interface Chats {
    chats: Chat[];
  }