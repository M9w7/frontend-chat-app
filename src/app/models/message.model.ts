export interface Message {
  messageId: string;
  chatId: string;
  senderId: string;
  receiverId: string;
  timestamp: Date;
  type: "text" | "image";
  textMessage: string;
  imageUrls: string[];
  sendingState: "sending" | "sent" | "error";
}

  
  export interface Messages {
    messages: Message[];
  }