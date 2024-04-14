export interface Message {
    message_id: string;
    chat_id: string;
    sender_id: string;
    reciever_id: string;
    timestamp: Date;
    type: "text" | "image" | "image-gallery" | "document" ;
    textMessage: string | null;
    imageUrls: string | string[] | null;
    documentUrls: string | string[] | null;
  }
  
  export interface Messages {
    messages: Message[];
  }