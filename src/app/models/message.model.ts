export interface Message {
    message_id: string;
    chat_id: string;
    sender_id: string;
    reciever_id: string;
    timestamp: Date;
    type: "text" | "image" | "document";
    content: string;
  }
  
  export interface Messages {
    messages: Message[];
  }