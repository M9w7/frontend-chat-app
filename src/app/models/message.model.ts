export interface Message {
  messageId: string;
  chatId: string | null;
  senderId: string;
  receiverId: string;
  timestamp: Date;
  type: "text" | "image";
  content: string;
  imageUrls: string[];
  sendingState: "sending" | "sent" | "error";
}

export type Messages = Message[]; 

export interface MessageGroup {
groupId: string;
messages: Message[];
// messages: string[];
align: "left" | "right";
showHeader: boolean;
showFooter: boolean;
// footerType: "sending" | "sent" | "error"
avatarUrl: string;
startTimestamp: Date;
endTimestamp: Date;
displayBadge?: Boolean;
} 

export function createMessageGroup(
myUserId: string,
groupId: string,
message: Message,
displayBadge: Boolean
): MessageGroup {
return {
  groupId: `${groupId}`,
  messages: [message],
  align: message.senderId === myUserId ? "right" : "left",
  showHeader: message.senderId !== myUserId,
  showFooter: message.senderId === myUserId,
  // footerType: message.senderId === myUserId ? "sending" : null,
  avatarUrl: message.senderId !== myUserId ? `./../../../assets/avatars/${message.senderId}` : "",
  startTimestamp: message.timestamp,
  endTimestamp: message.timestamp,
  displayBadge: displayBadge
};
}
