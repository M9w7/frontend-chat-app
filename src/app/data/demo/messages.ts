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
  { message_id: "1", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[0], type: "text", textMessage: "Hallo Moritz 😊", imageUrls: null, documentUrls: null },
  { message_id: "2", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[0], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_2.jpg"], documentUrls: null },
  { message_id: "3", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[2], type: "text", textMessage: "Wie geht es dir?", imageUrls: null, documentUrls: null },
  { message_id: "4", chat_id: "1", sender_id: "2", reciever_id: "1", timestamp: timestamps[3], type: "image", textMessage: "Ich hab ein paar Karten für das Spiel am Wochenende", imageUrls: ["./../../../assets/avatars/user_3.jpg", "./../../../assets/avatars/user_4.jpg"], documentUrls: null },
  { message_id: "5", chat_id: "1", sender_id: "2", reciever_id: "1", timestamp: timestamps[4], type: "text", textMessage: "Ich hoffe, es geht dir gut.", imageUrls: null, documentUrls: null },
  { message_id: "6", chat_id: "1", sender_id: "2", reciever_id: "1", timestamp: timestamps[5], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_5.jpg"], documentUrls: null },
  { message_id: "7", chat_id: "1", sender_id: "2", reciever_id: "1", timestamp: timestamps[6], type: "text", textMessage: "Hast du Pläne für das Wochenende?", imageUrls: null, documentUrls: null },
  { message_id: "8", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[7], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_7.jpg"], documentUrls: null },
  { message_id: "9", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[8], type: "text", textMessage: "Ich gehe ins Kino.", imageUrls: null, documentUrls: null },
  { message_id: "10", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[9], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_8.jpg"], documentUrls: null },
  { message_id: "11", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[10], type: "text", textMessage: "Willst du mitkommen?", imageUrls: null, documentUrls: null },
  { message_id: "12", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[11], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_9.jpg"], documentUrls: null },
  { message_id: "13", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[12], type: "text", textMessage: "Es wird ein guter Film sein.", imageUrls: null, documentUrls: null },
  { message_id: "14", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[13], type: "image", textMessage: null, imageUrls: ["./../../../assets/avatars/user_1.jpg", "./../../../assets/avatars/user_2.jpg"], documentUrls: null },
  { message_id: "15", chat_id: "1", sender_id: "1", reciever_id: "2", timestamp: timestamps[14], type: "text", textMessage: "Lass es mich wissen.", imageUrls: null, documentUrls: null }
];

// export const messageData = {
//   "chat_id": "chat_12345",
//   "messages": messages
// }