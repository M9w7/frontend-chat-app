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
  { messageId: "1", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[14], type: "text", textMessage: "Hallo Moritz 😊", imageUrls: [], documentUrls: [] },
  { messageId: "3", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[14], type: "text", textMessage: "Wie geht es dir?", imageUrls: [], documentUrls: [] },
  { messageId: "4", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[14], type: "image", textMessage: "Ich hab ein paar Karten für das Spiel am Wochenende", imageUrls: ["./../../../assets/avatars/user_3.jpg", "./../../../assets/avatars/user_4.jpg"], documentUrls: [] },
  // { messageId: "5", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[4], type: "text", textMessage: "Ich hoffe, es geht dir gut.", imageUrls: [], documentUrls: [] },
  // { messageId: "6", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[5], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_5.jpg"], documentUrls: [] },
  // { messageId: "7", chatId: "1", senderId: "2", recieverId: "1", timestamp: timestamps[6], type: "text", textMessage: "Hast du Pläne für das Wochenende?", imageUrls: [], documentUrls: [] },
  // { messageId: "8", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_7.jpg"], documentUrls: [] },
  // { messageId: "9", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[8], type: "text", textMessage: "Ich gehe ins Kino.", imageUrls: [], documentUrls: [] },
  // { messageId: "10", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[9], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_8.jpg"], documentUrls: [] },
  // { messageId: "11", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[10], type: "text", textMessage: "Willst du mitkommen?", imageUrls: [], documentUrls: [] },
  // { messageId: "12", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[11], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_9.jpg"], documentUrls: [] },
  { messageId: "13", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "text", textMessage: "Puh Wochenende wird schwierig", imageUrls: [], documentUrls: ["./../../../assets/avatars/user_5.jpg"] },
  { messageId: "15", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: "Muss doch MWA Projekt machen 🥲", imageUrls: ["./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg"], documentUrls: [] },
  { messageId: "15", chatId: "1", senderId: "1", recieverId: "2", timestamp: timestamps[14], type: "image", textMessage: "Ah stimmt, ich wollte dir doch auch noch von unserem letzten Meeting berichten. Du warst ja leider krank. Tim hat schon die Authentifizierung umgesetzt, wir können also demnächst starten 👍", imageUrls: [], documentUrls: [] }


];

// export const messageData = {
//   "chatId": "chat_12345",
//   "messages": messages
// }