import { Injectable } from '@angular/core';

import { Action, Selector, State, StateContext, Store } from '@ngxs/store';

import { AddMessage, LoadMessagesFromDatabase, MessageStream } from './message.actions';
import { MessageService } from 'src/app/services/message.service';
import { Message, MessageGroup, Messages, createMessageGroup } from 'src/app/models/message.model';
import { messagesDemo } from 'src/app/data/demo/messages';
import { last } from 'rxjs';
import { StateOperator, append, patch, updateItem } from '@ngxs/store/operators';
import _, { Dictionary, get } from 'lodash';


export type MessageStateModel = {
  messageGroups: { [groupId: string]: MessageGroup };
  messageIndex: { [messageId: string]: string };
  status: "pending" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: MessageStateModel = {
  messageGroups: {},
  messageIndex: {},
  status: "pending",
  error: null
}


@State<MessageStateModel>({
  name: 'messageState',
  defaults: initialState
})

@Injectable()
export class MessageState {

  //TODO: Use a service to get the userId
  public myId = "1";
  

  constructor(private messageService: MessageService, private store: Store) { }


  @Action(LoadMessagesFromDatabase)
  loadMessages({ patchState }: StateContext<MessageStateModel>) {
    patchState({
      status: "loading",
    });

    const messages = this.messageService.demoDatabase(); 
  
    let groupId = 0;
    const messageIdToGroupId: { [messageId: string]: string } = {};
    const sortedMessages = messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
    .reduce((groups: MessageGroup[], message: Message, index: number, array: Message[]): MessageGroup[] => {
      if (index === 0) {
        // Die erste Nachricht startet eine neue Gruppe
        messageIdToGroupId[message.messageId] = `${groupId}`;
        return [createMessageGroup(this.myId, `${groupId}`, message)];
      }
  
      const prevMessage = array[index - 1];
      const timeDiff = Math.abs(message.timestamp.getTime() - prevMessage.timestamp.getTime()) / 1000 / 60; // Zeitdifferenz in Minuten
  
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
        groups.push(createMessageGroup(this.myId, `${groupId}`, message));
      }
  
      return groups;
    }, []);

    patchState({
      messageGroups: _.fromPairs(sortedMessages.map(group => [group.groupId, group])),
      messageIndex: messageIdToGroupId,
      status: "success"
    });
  }



  @Action(MessageStream) 
  messageStream({ patchState }: StateContext<MessageStateModel>, state: MessageStateModel) {

    setTimeout(() => {
      const newMessage = this.messageService.demoEndpoint();
      this.store.dispatch(new AddMessage(newMessage));
    }, 5000);

    setTimeout(() => {
      const newMessage = this.messageService.demoEndpoint2();
      this.store.dispatch(new AddMessage(newMessage));
    }, 10000);


  }




@Action(AddMessage)
addMessage(ctx: StateContext<MessageStateModel>, { payload }: AddMessage) {
  const state = ctx.getState();
  const lastGroupId: string = Object.keys(state.messageGroups).sort().pop()?.toString() ?? '';  
  const lastGroup = state.messageGroups[lastGroupId!];
  // const lastGroup = getLastMessageGroup(state);

  if (!state.messageGroups || !lastGroup) {
    // Erstellt eine neue Gruppe
    const newGroup = createMessageGroup(this.myId, "0", payload);
    ctx.patchState({
      messageGroups: { "0": newGroup },
      messageIndex: { [payload.messageId]: "0" }
    });
  } else {
    const timeDiff = Math.abs(payload.timestamp.getTime() - lastGroup.endTimestamp.getTime()) / 1000 / 60; // Zeitdifferenz in Minuten

    if (timeDiff < 2 && payload.senderId === lastGroup.messages[0].senderId) {
      // Fügt die Nachricht zur letzten Gruppe hinzu
      lastGroup.messages.push(payload);
      lastGroup.endTimestamp = payload.timestamp;
      ctx.patchState({
        messageGroups: { ...state.messageGroups, [lastGroupId]: lastGroup },
        messageIndex: { ...state.messageIndex, [payload.messageId]: lastGroupId }
      });
    } else {
      // Erstellt eine neue Gruppe
      const newGroupId = (parseInt(lastGroupId) + 1).toString();
      const newGroup = createMessageGroup(this.myId, newGroupId, payload);
      ctx.patchState({
        messageGroups: { ...state.messageGroups, [newGroupId]: newGroup },
        messageIndex: { ...state.messageIndex, [payload.messageId]: newGroupId }
      });
    }
  }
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
