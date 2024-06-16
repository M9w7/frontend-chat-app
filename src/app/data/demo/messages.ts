import { Message } from "src/app/models/message.model";

let jetzt = new Date();

let timestamps = [
    new Date(), // Heute
    new Date(jetzt.getTime() - 24 * 60 * 60 * 1000), // Gestern
    new Date(jetzt.getTime() - 2 * 24 * 60 * 60 * 1000), // Vor zwei Tagen
    new Date(jetzt.getTime() - 7 * 24 * 60 * 60 * 1000), // Vor sieben Tagen
];

export let messagesDemo: Message[] = [
    { messageId: "1", chatId: "1", senderId: "google-oauth2|109787891383526562316", receiverId: "auth0|661be1a82875554618de88bd", timestamp: timestamps[1], type: "text", content: "Hallo Moritz 😊", imageUrls: [], sendingState: "sent" },
    { messageId: "2", chatId: "1", senderId: "google-oauth2|109787891383526562316", receiverId: "auth0|661be1a82875554618de88bd", timestamp: timestamps[1], type: "text", content: "Wie geht es dir?", imageUrls: [], sendingState: "sent" },
    { messageId: "3", chatId: "1", senderId: "google-oauth2|109787891383526562316", receiverId: "auth0|661be1a82875554618de88bd", timestamp: timestamps[3], type: "image", content: "Moin", imageUrls: ["./../../../assets/avatars/user_3.jpg"], sendingState: "sent" },
    { messageId: "4", chatId: "1", senderId: "auth0|661be1a82875554618de88bd", receiverId: "google-oauth2|109787891383526562316", timestamp: timestamps[3], type: "text", content: "Puh Wochenende wird schwierig", imageUrls: [], sendingState: "sending" },

    { messageId: "5", chatId: "1", senderId: "auth0|661be1a82875554618de88bd", receiverId: "google-oauth2|109787891383526562316", timestamp: timestamps[3], type: "image", content: "Ah stimmt, ich wollte dir doch auch noch von unserem letzten Meeting berichten. Du warst ja leider krank. Tim hat schon die Authentifizierung umgesetzt, wir können also demnächst starten 👍", imageUrls: [], sendingState: "sent" },
    { messageId: "6", chatId: "1", senderId: "auth0|661be1a82875554618de88bd", receiverId: "google-oauth2|109787891383526562316", timestamp: timestamps[3], type: "image", content: "Muss doch MWA Projekt machen 🥲", imageUrls: ["./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg", "./../../../assets/avatars/user_5.jpg", "./../../../assets/avatars/user_6.jpg"], sendingState: "sent" },
    { messageId: "7", chatId: "1", senderId: "auth0|661be1a82875554618de88bd", receiverId: "google-oauth2|109787891383526562316", timestamp: timestamps[3], type: "text", content: "Puh Wochenende wird schwierig", imageUrls: [], sendingState: "sending" },
    { messageId: "8", chatId: "1", senderId: "auth0|661be1a82875554618de88bd", receiverId: "google-oauth2|109787891383526562316", timestamp: timestamps[3], type: "image", content: "Ah stimmt, ich wollte dir doch auch noch von unserem letzten Meeting berichten. Du warst ja leider krank. Tim hat schon die Authentifizierung umgesetzt, wir können also demnächst starten 👍", imageUrls: [], sendingState: "sent" },


    {
        messageId: "9",
        chatId: "1",
        senderId: "auth0|661be1a82875554618de88bd",
        receiverId: "google-oauth2|109787891383526562316",
        timestamp: timestamps[0],
        type: "text",
        content: "Hey, wie geht's? 😊",
        imageUrls: [],
        sendingState: "sent"
    },
    {
        messageId: "10",
        chatId: "1",
        senderId: "google-oauth2|109787891383526562316",
        receiverId: "auth0|661be1a82875554618de88bd",
        timestamp: timestamps[0],
        type: "text",
        content: "Hallo! Mir geht's gut, danke! Und dir? 🌟",
        imageUrls: [],
        sendingState: "sent"
    },
    {
        messageId: "11",
        chatId: "1",
        senderId: "auth0|661be1a82875554618de88bd",
        receiverId: "google-oauth2|109787891383526562316",
        timestamp: timestamps[1],
        type: "text",
        content: "Mir geht's auch gut! Hast du Lust, heute Abend etwas zu unternehmen? 🎉",
        imageUrls: [],
        sendingState: "sending"
    },
    {
        messageId: "4",
        chatId: "1",
        senderId: "google-oauth2|109787891383526562316",
        receiverId: "auth0|661be1a82875554618de88bd",
        timestamp: timestamps[1],
        type: "text",
        content: "Klar! Was schlägst du vor? 🤔",
        imageUrls: [],
        sendingState: "error"
    },
    {
        messageId: "12",
        chatId: "1",
        senderId: "auth0|661be1a82875554618de88bd",
        receiverId: "google-oauth2|109787891383526562316",
        timestamp: timestamps[2],
        type: "text",
        content: "Vielleicht können wir ins Kino gehen? 🎬",
        imageUrls: [],
        sendingState: "sent"
    },
    {
        messageId: "13",
        chatId: "1",
        senderId: "google-oauth2|109787891383526562316",
        receiverId: "auth0|661be1a82875554618de88bd",
        timestamp: timestamps[2],
        type: "text",
        content: "Super Idee! Wann und welchen Film? 🍿",
        imageUrls: [],
        sendingState: "sent"
    },



];

// export const messageData = {
//  "chatId": "chat_12345",
//  "messages": messages
// }