import { Message } from './message.model';

export interface Chat {
  chatId: string;
  participantIds: string[];
  lastMessage: Message | null ;
  event: "delete" | "create" | "update";
}

export interface Chats {
    chats: Chat[];
  }
