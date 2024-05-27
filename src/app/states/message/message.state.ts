import { Injectable } from '@angular/core';

import { Action, Selector, State, StateContext, Store } from '@ngxs/store';

import { AddMessage, LoadMessagesFromDatabase, MessageStream, UpdateMessage } from './message.actions';
import { MessageService } from 'src/app/services/message.service';
import { Message, MessageGroup, Messages, createMessageGroup } from 'src/app/models/message.model';
import { messagesDemo } from 'src/app/data/demo/messages';
import { last } from 'rxjs';
import { StateOperator, append, patch, updateItem } from '@ngxs/store/operators';
import _, { Dictionary, get } from 'lodash';
import { UserState } from '../user/user.state';


export type MessageStateModel = {
  messageGroups: { [groupId: string]: MessageGroup };
  messageIndex: { [messageId: string]: string };
  lastMessageId: string;
  status: "pending" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: MessageStateModel = {
  messageGroups: {},
  messageIndex: {},
  lastMessageId: "",
  status: "pending",
  error: null
}


@State<MessageStateModel>({
  name: 'messageState',
  defaults: initialState
})

@Injectable()
export class MessageState {
  private myId: string = '';
  constructor(private messageService: MessageService, private store: Store) { 
    this.store.select(state => state.userState.user).subscribe(user => {
      this.myId = user?.userId ?? '';
    });
  }


  @Action(LoadMessagesFromDatabase)
  loadMessages(ctx: StateContext<MessageStateModel>) {
    ctx.patchState({
      status: "loading",
    });

    const myId: string = this.store.selectSnapshot(UserState.getMyUser).userId;

    const messages = this.messageService.demoDatabase(); 
  
    let groupId = 0;
    const messageIdToGroupId: { [messageId: string]: string } = {};
    // const sortedMessages = messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
    const sortedMessages = messages
    .reduce((groups: MessageGroup[], message: Message, index: number, array: Message[]): MessageGroup[] => {
      if (index === 0) {
        // Die erste Nachricht startet eine neue Gruppe
        messageIdToGroupId[message.messageId] = `${groupId}`;
        
        return [createMessageGroup(myId, `${groupId}`, message)];
      }
  
      const prevMessage = array[index - 1];
      const timestamp = new Date(message.timestamp);
      const previousTimestamp = new Date(prevMessage.timestamp);
      const timeDiff = Math.abs(timestamp.getTime() - previousTimestamp.getTime()) / 1000 / 60; // Zeitdifferenz in Minuten
  
      if (timeDiff < 2 && message.senderId === prevMessage.senderId) {
        // Fügt die Nachricht zur aktuellen Gruppe hinzu
        const group = groups[groups.length - 1];
        group.messages.push(message);
        group.endTimestamp = message.timestamp;
        messageIdToGroupId[message.messageId] = group.groupId;
      } else {
        // Startet eine neue Gruppe
        groupId++;
        messageIdToGroupId[message.messageId] = `${groupId}`;
        
        groups.push(createMessageGroup(myId, `${groupId}`, message));
      }
  
      return groups;
    }, []);

    ctx.patchState({
      messageGroups: _.fromPairs(sortedMessages.map(group => [group.groupId, group])),
      messageIndex: messageIdToGroupId,
      lastMessageId: sortedMessages[sortedMessages.length - 1].messages[sortedMessages[sortedMessages.length - 1].messages.length - 1].messageId,
      status: "success"
    });
  }



  @Action(MessageStream) 
  messageStream({ patchState }: StateContext<MessageStateModel>, state: MessageStateModel) {

    // setTimeout(() => {
    //   const newMessage = this.messageService.demoEndpoint();
    //   this.store.dispatch(new AddMessage(newMessage));
    // }, 3000);

    // setTimeout(() => {
    //   this.store.dispatch(new UpdateMessage('100', { sendingState: 'sent', timestamp: new Date() }));
    // }, 5000);

    // setTimeout(() => {
    //   const newMessage = this.messageService.demoEndpoint2();
    //   this.store.dispatch(new AddMessage(newMessage));
    // }, 7000);

    // setTimeout(() => {
    //   this.store.dispatch(new UpdateMessage('100', { sendingState: 'error', timestamp: new Date() }));
    // }, 9000);


  }




@Action(AddMessage)
addMessage(ctx: StateContext<MessageStateModel>, { payload }: AddMessage) {
  const state = ctx.getState();
  const lastGroupId: string = Object.keys(state.messageGroups).sort().pop()?.toString() ?? '';  
  let lastGroup = state.messageGroups[lastGroupId!];
  // const lastGroup = getLastMessageGroup(state);

  const myId: string = this.store.selectSnapshot(UserState.getMyUser).userId;

  if (!state.messageGroups || !lastGroup) {
    // Erstellt eine neue Gruppe
    
    const newGroup = createMessageGroup(myId, "0", payload);
    ctx.patchState({
      messageGroups: { "0": newGroup },
      messageIndex: { [payload.messageId]: "0" },
      lastMessageId: payload.messageId
    });
  } else {
    const timestamp = new Date(payload.timestamp);
    const previousTimestamp = new Date(lastGroup.endTimestamp);
    const timeDiff = Math.abs(timestamp.getTime() - previousTimestamp.getTime()) / 1000 / 60; // Zeitdifferenz in Minuten

    if (timeDiff < 2 && payload.senderId === lastGroup.messages[0].senderId) {
      // Fügt die Nachricht zur letzten Gruppe hinzu
      let updatedLastGroup = { ...lastGroup, messages: [...lastGroup.messages, payload] };      
      updatedLastGroup.endTimestamp = payload.timestamp;
      ctx.patchState({
        messageGroups: { ...state.messageGroups, [lastGroupId]: updatedLastGroup },
        messageIndex: { ...state.messageIndex, [payload.messageId]: lastGroupId },
        lastMessageId: payload.messageId
      });
    } else {
      // Erstellt eine neue Gruppe
      const newGroupId = (parseInt(lastGroupId) + 1).toString();
      
      const newGroup = createMessageGroup(myId, newGroupId, payload);
      ctx.patchState({
        messageGroups: { ...state.messageGroups, [newGroupId]: newGroup },
        messageIndex: { ...state.messageIndex, [payload.messageId]: newGroupId },
        lastMessageId: payload.messageId
      });
    }
  }
}




@Action(UpdateMessage)
updateMessage({ getState, patchState }: StateContext<MessageStateModel>, { messageId, updates }: UpdateMessage) {
  const state = getState();
  const groupId = state.messageIndex[messageId];
  const group = state.messageGroups[groupId];
  if (!group) {
    throw new Error(`Group not found for message with id ${messageId}`);
  }
  const messageIndex = group.messages.findIndex((msg: Message) => msg.messageId === messageId);
  if (messageIndex === -1) {
    throw new Error(`Message with id ${messageId} not found`);
  }
  const updatedMessages = [...group.messages];
  updatedMessages[messageIndex] = { ...updatedMessages[messageIndex], ...updates };
  patchState({
    messageGroups: {
      ...state.messageGroups,
      [groupId]: { ...group, messages: updatedMessages }
    }
  });
}
  

  @Selector([MessageState])
  static getAllMessages(state: MessageStateModel): { [groupId: string]: MessageGroup } {
    return state.messageGroups ?? {};
  }
  
  @Selector([MessageState])
  static getLastMessageGroup(state: MessageStateModel): MessageGroup | null {
    if (!state.messageGroups) {
      return null;
    }
    const lastGroupId = Object.keys(state.messageGroups).sort().pop();
    return state.messageGroups[lastGroupId as string] ?? null;
  }

  @Selector([MessageState])
  static getLastMessage(state: MessageStateModel): Message | null {
    const lastGroup = MessageState.getLastMessageGroup(state);
    return lastGroup?.messages[lastGroup.messages.length - 1] ?? null;
  }

  @Selector([MessageState])
  static getLastMessageId(state: MessageStateModel): string {
    return state.lastMessageId;
  }
  
  
  @Selector([MessageState])
  static getMessageGroupById(state: MessageStateModel): (groupId: string) => MessageGroup | undefined {
    return (groupId: string) => state.messageGroups?.[groupId];
  }

  @Selector([MessageState])
  static getMessageById(state: MessageStateModel): (messageId: string) => Message | undefined {
    return (messageId: string) => {
      const groupId = state.messageIndex[messageId];
      return state.messageGroups?.[groupId]?.messages.find((msg: Message) => msg.messageId === messageId);
    };
  }

}
