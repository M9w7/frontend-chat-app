export interface Message {
  messageId: string;
  chatId: string;
  senderId: string;
  recieverId: string;
  timestamp: Date;
  type: "text" | "image";
  textMessage: string | null;
  imageUrls: string[];
}

export type Messages = Message[]; 