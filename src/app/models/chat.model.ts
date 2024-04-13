import { Message } from './message.model';

export interface Chat {
    chat_id: string;
    participant_ids: string[];
    last_message: Message;
  }

export interface Chats {
    chats: Chat[];
  }