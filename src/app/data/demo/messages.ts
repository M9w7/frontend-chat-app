import { Message } from "src/app/models/message.model";

let jetzt = new Date();

let timestamps = [
 new Date(jetzt.getTime() - 30 * 1000),
 new Date(jetzt.getTime() - 60 * 1000),
 new Date(jetzt.getTime() - 2 * 60 * 1000),
 new Date(jetzt.getTime() - 5 * 60 * 1000),
 new Date(jetzt.getTime() - 24 * 60 * 60 * 1000),
 new Date(jetzt.getTime() - 7 * 24 * 60 * 60 * 1000),
 new Date(jetzt.getTime() - 10 * 60 * 1000),
 new Date(jetzt.getTime() - 15 * 60 * 1000),
 new Date(jetzt.getTime() - 20 * 60 * 1000),
 new Date(jetzt.getTime() - 25 * 60 * 1000),
 new Date(jetzt.getTime() - 30 * 60 * 1000),
 new Date(jetzt.getTime() - 35 * 60 * 1000),
 new Date(jetzt.getTime() - 40 * 60 * 1000),
 new Date(jetzt.getTime() - 45 * 60 * 1000),
 new Date(jetzt.getTime() - 50 * 60 * 1000)
];

export let messagesDemo: Message[] = [
 { messageId: "1", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[14], type: "text", textMessage: "Hallo Moritz 😊", imageUrls: [], sendingState: "sent" },
 { messageId: "2", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[14], type: "text", textMessage: "Wie geht es dir?", imageUrls: [], sendingState: "sent" },
 { messageId: "3", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[14], type: "image", textMessage: "Ich hab ein paar Karten für das Spiel am Wochenende", imageUrls: ["./../../../assets/avatars/user_3.jpg", "./../../../assets/avatars/user_4.jpg"], sendingState: "sent" },
 { messageId: "4", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "text", textMessage: "Puh Wochenende wird schwierig", imageUrls: [], sendingState: "sending" },
 { messageId: "5", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: "Ah stimmt, ich wollte dir doch auch noch von unserem letzten Meeting berichten. Du warst ja leider krank. Tim hat schon die Authentifizierung umgesetzt, wir können also demnächst starten 👍", imageUrls: [], sendingState: "sent" },
 { messageId: "6", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: "Muss doch MWA Projekt machen 🥲", imageUrls: ["./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg"], sendingState: "sent" },
 { messageId: "7", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "text", textMessage: "Puh Wochenende wird schwierig", imageUrls: [], sendingState: "sending" },
 { messageId: "8", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: "Ah stimmt, ich wollte dir doch auch noch von unserem letzten Meeting berichten. Du warst ja leider krank. Tim hat schon die Authentifizierung umgesetzt, wir können also demnächst starten 👍", imageUrls: [], sendingState: "sent" },
 { messageId: "9", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: "Muss doch MWA Projekt machen 🥲", imageUrls: ["./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg"], sendingState: "sent" },


];

// export const messageData = {
//  "chatId": "chat_12345",
//  "messages": messages
// }