import { Message } from './message.model';
import { Friend } from './user.model';

export interface Chat {
  chatId: string;
  participantIds: string[];
  lastMessage: Message | null ;
  friend?: Friend | null | undefined;
  event?: "delete" | "create" | "update";
}

export interface Chats {
    chats: Chat[];
  }
