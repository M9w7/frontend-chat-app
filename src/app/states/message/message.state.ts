import { Injectable } from '@angular/core';

import { Action, Selector, State, StateContext, Store } from '@ngxs/store';

import { AddMessage, LoadMessagesFromDatabase, MessageStream } from './message.actions';
import { MessageService } from 'src/app/services/message.service';
import { Message, Messages } from 'src/app/models/message.model';
import { messagesDemo } from 'src/app/data/demo/messages';
import { last } from 'rxjs';
import { StateOperator, append, patch, updateItem } from '@ngxs/store/operators';

// @Injectable({
//   providedIn: 'root'
// })

export type MessageGroup = {
  groupId: number;
  messages: Message[];
  align: "left" | "right";
  showHeader: boolean;
  showFooter: boolean;
  footerType: "sending" | "sent" | "error" | null
  avatarUrl: string;
  startTimestamp: Date;
  endTimestamp: Date;
} 

export type MessageStateModel = {
  messages: MessageGroup[];
  status: "pending" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: MessageStateModel = {
  messages: [],
  status: "pending",
  error: null
}


@State<MessageStateModel>({
  name: 'messageState',
  defaults: initialState
})

@Injectable()
export class MessageState {

  public myId = "1";
  

  constructor(private messageService: MessageService, private store: Store) { }

  @Action(LoadMessagesFromDatabase)
  loadMessages({ patchState }: StateContext<MessageStateModel>) {
    patchState({
      status: "loading",
    });

    const messages = this.messageService.demoDatabase(); 
  
    let groupId = 0;
    const sortedMessages = messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
    .reduce((groups: MessageGroup[], message: Message, index: number, array: Message[]): MessageGroup[] => {
      if (index === 0) {
        // Die erste Nachricht startet eine neue Gruppe
        return [{
          groupId: groupId,
          messages: [message],
          align: message.sender_id === this.myId ? "right" : "left",
          showHeader: message.sender_id !== this.myId,
          showFooter: message.sender_id === this.myId,
          footerType: message.sender_id === this.myId ? "sending" : null,
          avatarUrl: message.sender_id !== this.myId ? `./../../../assets/avatars/${message.sender_id}` : "",
          startTimestamp: message.timestamp,
          endTimestamp: message.timestamp
        }];
      }
  
      const prevMessage = array[index - 1];
      const timeDiff = Math.abs(message.timestamp.getTime() - prevMessage.timestamp.getTime()) / 1000 / 60; // Zeitdifferenz in Minuten
  
      if (timeDiff < 2 && message.sender_id === prevMessage.sender_id) {
        // Fügt die Nachricht zur aktuellen Gruppe hinzu
        const group = groups[groups.length - 1];
        group.messages.push(message);
        group.endTimestamp = message.timestamp;
      } else {
        // Startet eine neue Gruppe
        groupId++;
        groups.push({
          groupId: groupId,
          messages: [message],
          align: message.sender_id === this.myId ? "right" : "left",
          showHeader: message.sender_id !== this.myId,
          showFooter: message.sender_id === this.myId,
          footerType: message.sender_id === this.myId ? "sending" : null,
          avatarUrl: message.sender_id !== this.myId ? `./../../../assets/avatars/${message.sender_id}` : "",
          startTimestamp: message.timestamp,
          endTimestamp: message.timestamp
        });
      }
  
      return groups;
    }, []);
  
    patchState({
      messages: sortedMessages,
      status: "success"
    });
  }

  @Action(MessageStream) 
  messageStream({ patchState }: StateContext<MessageStateModel>, state: MessageStateModel) {

    const newMessage = this.messageService.demoEndpoint();

    this.store.dispatch(new AddMessage(newMessage));

    console.log("newMessage", newMessage);
  }




  @Action(AddMessage)
  addMessage(ctx: StateContext<MessageStateModel>, { payload }: AddMessage) {
    const state = ctx.getState();
    const lastGroup = MessageState.getLastMessageGroup(state);
  
    if (!state.messages && !lastGroup) {
      // Erstellt eine neue Gruppe
      const newGroup = this.createMessageGroup(payload, 0);
      ctx.setState(
        patch<MessageStateModel>({
          messages: append<MessageGroup>([newGroup])
        })
      );

    } else if (lastGroup) {
      const timeDiff = Math.abs(payload.timestamp.getTime() - lastGroup.endTimestamp.getTime()) / 1000 / 60; // Zeitdifferenz in Minuten
  
      if (timeDiff < 2 && payload.sender_id === lastGroup.messages[0].sender_id) {
        // Fügt die Nachricht zur letzten Gruppe hinzu
        ctx.setState(
          patch<MessageStateModel>({
            messages: updateItem<MessageGroup>(
              state.messages.length - 1,
              group => ({ ...group, messages: [...group.messages, payload], endTimestamp: payload.timestamp })
            )
          }) 
        );


      } else {
        // Erstellt eine neue Gruppe
        const newGroup = this.createMessageGroup(payload, lastGroup.groupId + 1);
        ctx.setState(
          patch<MessageStateModel>({
            messages: append<MessageGroup>([newGroup])
          })
        );
      }
    }
  }
  
  private createMessageGroup(payload: Message, groupId: number): MessageGroup {
    return {
      groupId: groupId,
      messages: [payload],
      align: payload.sender_id === this.myId ? "right" : "left",
      showHeader: payload.sender_id !== this.myId,
      showFooter: payload.sender_id === this.myId,
      footerType: payload.sender_id === this.myId ? "sending" : null,
      avatarUrl: payload.sender_id !== this.myId ? `./../../../assets/avatars/${payload.sender_id}` : "",
      startTimestamp: payload.timestamp,
      endTimestamp: payload.timestamp
    };
  }


  @Selector([MessageState])
  static getAllMessages(state: MessageStateModel): MessageGroup[] {
    return state.messages ?? [];
  }

  @Selector([MessageState])
  static getLastMessageGroup(state: MessageStateModel): MessageGroup | null {
    if (!state.messages) {
      return null;
    }
    return state.messages[state.messages.length - 1];
  }

  @Selector([MessageState])
  static getLastMessage(state: MessageStateModel): Message | null {
    if (!state.messages) {
      return null;
    }
    return (state.messages[state.messages.length - 1]).messages[state.messages[state.messages.length - 1].messages.length - 1]  ?? null;
  }

  

  @Selector([MessageState])
  getMessageById(id: number, state: MessageStateModel): MessageGroup | undefined {
    return state.messages?.find((message: MessageGroup) => message.groupId === id);
  }
}
