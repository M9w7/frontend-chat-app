import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext, Store, createSelector } from '@ngxs/store';
import { MessageService } from 'src/app/services/message.service';
import { Message, MessageGroup, Messages, createMessageGroup } from 'src/app/models/message.model';
import _, { Dictionary, get } from 'lodash';
import { UserState } from '../user/user.state';
import { MessageActions } from './message.actions';

export type MessageStateModel = {
  messageGroups: { [groupId: string]: MessageGroup };
  messageIndex: { [messageId: string]: string };
  lastMessageId: string;
  status: 'pending' | 'loading' | 'success' | 'error';
  error: string | null;
};

const initialState: MessageStateModel = {
  messageGroups: {},
  messageIndex: {},
  lastMessageId: '',
  status: 'pending',
  error: null,
};

@State<MessageStateModel>({
  name: 'messageState',
  defaults: initialState,
})
@Injectable()
export class MessageState {
  private myId: string = '';

  constructor(private messageService: MessageService, private store: Store) {
    this.store
      .select((state) => state.userState.user)
      .subscribe((user) => {
        this.myId = user?.userId ?? '';
      });
  }

  @Action(MessageActions.Get)
  loadMessages(ctx: StateContext<MessageStateModel>, {payload}: MessageActions.Get) {
    ctx.setState(initialState);

    ctx.patchState({
      status: 'loading',
    });

    const myId: string = this.store.selectSnapshot(UserState.getMyUser).userId;
    this.messageService.getChatMessages(payload)
      .then((messages: Message[]) => {
        const sortedMessages = _.sortBy(messages, message => new Date(message.timestamp).getTime());
        sortedMessages.forEach((message) => {
          this.handleMessage(ctx, myId, message);
        });
      })
      .then(() => {
        this.store.dispatch(new MessageActions.Success());
      })
      .catch((error) => console.error(error));
  }

  @Action(MessageActions.Add)
  addMessage(ctx: StateContext<MessageStateModel>, { payload }: MessageActions.Add) {
    const myId: string = this.store.selectSnapshot(UserState.getMyUser).userId;
    this.handleMessage(ctx, myId, payload);
  }

  @Action(MessageActions.Update)
  updateMessage(
    { getState, patchState }: StateContext<MessageStateModel>,
    { messageId, updates }: MessageActions.Update
  ) {
    const state = getState();
    if ( Object.keys(state.messageGroups).length > 0) {
      const groupId = state.messageIndex[messageId];
      const group = state.messageGroups[groupId];
      if (!group) {
        throw new Error(`Group not found for message with id ${messageId}`);
      }
      const messageIndex = group.messages.findIndex(
        (msg: Message) => msg.messageId === messageId
      );
      if (messageIndex === -1) {
        throw new Error(`Message with id ${messageId} not found`);
      }
      const updatedMessages = [...group.messages];
      updatedMessages[messageIndex] = {
        ...updatedMessages[messageIndex],
        ...updates,
      };
      patchState({
        messageGroups: {
          ...state.messageGroups,
          [groupId]: { ...group, messages: updatedMessages },
        },
      });
    }
  }

  @Action(MessageActions.Clear)
  clearMessageState({ setState }: StateContext<MessageStateModel>) {
    setState(initialState);
  }

  @Selector([MessageState])
  static getAllMessages(state: MessageStateModel): {
    [groupId: string]: MessageGroup;
  } {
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

  // @Selector([MessageState])
  // static getMessageGroupById(
  //   state: MessageStateModel
  // ): (groupId: string) => MessageGroup | undefined {
  //   return (groupId: string) => state.messageGroups?.[groupId];
  // }
  static getMessageGroupById(groupId: string) {
    return createSelector([MessageState], (state: MessageStateModel): MessageGroup | undefined => {
      return state.messageGroups?.[groupId]
    })
  }

  // @Selector([MessageState])
  // static getMessageById(
  //   state: MessageStateModel
  // ): (messageId: string) => Message | undefined {
  //   return (messageId: string) => {
  //     const groupId = state.messageIndex[messageId];
  //     return state.messageGroups?.[groupId]?.messages.find(
  //       (msg: Message) => msg.messageId === messageId
  //     );
  //   };
  // }
  static getMessageById(messageId: string) {
    return createSelector([MessageState], (state: MessageStateModel): Message | undefined => {
      const groupId = state.messageIndex[messageId];
      return state.messageGroups?.[groupId]?.messages.find(msg => msg.messageId === messageId);
    });
  }

  private handleMessage(ctx: StateContext<MessageStateModel>, myId: string, message: Message) {
    const state = ctx.getState();
    const lastGroupId: string =
      Object.keys(state.messageGroups)
        .sort((a, b) => parseInt(a) - parseInt(b))
        .pop()
        ?.toString() ?? '';
    let lastGroup = state.messageGroups[lastGroupId!];

    if (!state.messageGroups || !lastGroup) {
      // Erstellt die erste Message-Gruppe
      this.createNewGroup(ctx, state, myId, '0', message);
    } else {
      const timestamp: Date = new Date(message.timestamp);
      const previousTimestamp: Date = new Date(lastGroup.endTimestamp);
      const timeDiff = Math.abs(
        (timestamp.getTime() - previousTimestamp.getTime()) / (1000 * 60)
      );

      if (timeDiff < 2 && message.senderId === lastGroup.messages[0].senderId) {
        // Fügt die Nachricht zur letzten Gruppe hinzu
        this.updateLastGroup(ctx, state, lastGroupId, lastGroup, message);
      } else {
        // Erstellt eine neue Gruppe
        const newGroupId = (parseInt(lastGroupId) + 1).toString();
        this.createNewGroup(ctx, state, myId, newGroupId, message);
      }
    }
  }

  private createNewGroup(
    ctx: StateContext<MessageStateModel>,
    state: MessageStateModel,
    myId: string,
    groupId: string,
    payload: Message
  ) {
    const newGroup = createMessageGroup(myId, groupId, payload);
    ctx.patchState({
      messageGroups: { ...state.messageGroups, [groupId]: newGroup },
      messageIndex: { ...state.messageIndex, [payload.messageId]: groupId },
      lastMessageId: payload.messageId,
    });
  }

  private updateLastGroup(
    ctx: StateContext<MessageStateModel>,
    state: MessageStateModel,
    lastGroupId: string,
    lastGroup: MessageGroup,
    payload: Message
  ) {
    let updatedLastGroup = {
      ...lastGroup,
      messages: [...lastGroup.messages, payload],
      endTimestamp: payload.timestamp,
    };
    ctx.patchState({
      messageGroups: {
        ...state.messageGroups,
        [lastGroupId]: updatedLastGroup,
      },
      messageIndex: { ...state.messageIndex, [payload.messageId]: lastGroupId },
      lastMessageId: payload.messageId,
    });
  }
}
