import { Injectable } from '@angular/core';
import { State, Action, StateContext, Store, Select, Selector } from '@ngxs/store';
import { Chat} from '../../models/chat.model';
import { ChatService } from 'src/app/services/chat.service';
import { UserState, UserStateModel } from '../user/user.state';
import _ from 'lodash';

import { Chats } from './chat.actions';
import { append, patch, removeItem, updateItem } from '@ngxs/store/operators';

export type ChatStateModel = {
  chats: Chat[];
  selectedChat: Chat | null;
  status: "pending" | "loading" | "success" | "error";
}

const initialState: ChatStateModel = {
  chats: [],
  selectedChat: null,
  status: "pending"
}

@State<ChatStateModel>({
  name: 'chat',
  defaults: initialState
})
@Injectable()
export class ChatState {
  constructor(private chatService: ChatService, private store: Store) {}

  @Action(Chats.Add)
  add(ctx: StateContext<ChatStateModel>, { payload }: Chats.Add) {
    const state = ctx.getState()
    const chats = [payload, ...state.chats]
    ctx.patchState({
      chats: chats
    })
    // this.chatService.createChat(payload)
    // .then((response: Chat) => {
    //   let state = ctx.getState();
    //   let chats = [...state.chats, response];
    
    //   chats = _.sortBy(chats, chat => {
    //     return chat.lastMessage?.timestamp ? -new Date(chat.lastMessage.timestamp).getTime() : 0;
    //   });
    
    //   ctx.patchState({ chats });
    // })
    // .then(() => {
    //   ctx.dispatch(new Chats.Success());
    // })
    // .catch((error) => {
    //   ctx.dispatch(new Chats.Error(error));
    // }
    // );

  }

@Action(Chats.Update)
update(ctx: StateContext<ChatStateModel>, { payload }: Chats.Update) {
  this.chatService.updateLastMessage(payload.chatId, payload.updatedChat.lastMessage!)
    .then((response: Chat) => {
      ctx.setState(
        patch<ChatStateModel>({
          chats: updateItem<Chat>(
            chat => chat.chatId === payload.chatId,
            response
          )
        })
      );
    })
    .then(() => {
      ctx.dispatch(new Chats.Success());
    })
    .catch((error) => {
      ctx.dispatch(new Chats.Error(error));
    });
}

@Action(Chats.Get)
get({ patchState }: StateContext<ChatStateModel>) {
  patchState({
    status: "loading"
  });
  
  this.store.select(UserState.getMyUserStatus).subscribe((status: string) => {
    if (status === 'success') {
      const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
      this.chatService.getUserChats(myUserId)
      .then(chats => {
        chats = chats.map(chat => {
          const friendId = chat.participantIds.find(id => id !== myUserId);
          const friend = friendId ? this.store.selectSnapshot(UserState.getFriendById)(friendId) : null;
          return { ...chat, friend };
        })
        chats = _.sortBy(chats, chat => {
          return chat.lastMessage?.timestamp ? -new Date(chat.lastMessage.timestamp).getTime() : 0;
        });

        patchState({
          chats: chats,
          status: "success"
        });
      })
      .then(() => {
        this.store.dispatch(new Chats.Success());
      })
      .catch((error) => console.error(error));
    }
  });
}

  @Action(Chats.Delete)
  delete(ctx: StateContext<ChatStateModel>, { chatId }: Chats.Delete) {

    ctx.setState(
      patch<ChatStateModel>({
        chats: removeItem<Chat>(chat => chat.chatId === chatId)
      })
    );
  }

  //TODO: Implement Success and Error with the Toast Service

  @Action(Chats.Select)
  selectChat(ctx: StateContext<ChatStateModel>, { chatId }: Chats.Select) {
    const state = ctx.getState()
    const chat = state.chats.find(chat => chat.chatId === chatId);
    
    ctx.patchState({
      selectedChat: chat ? chat : null
    });
  }

  @Action(Chats.Clear)
  clearSelectedChat(ctx: StateContext<ChatStateModel>) {
    ctx.patchState({
      selectedChat: null
    });
  }

  @Selector([ChatState])
  static getChats(state: ChatStateModel): Chat[] {
    return state.chats;
  }

  @Selector([ChatState])
  static getSelectedChat(state: ChatStateModel): Chat | null {
    return state.selectedChat;
  }

  @Selector([ChatState])
  static getChatById(state: ChatStateModel): (chatId: string) => Chat | undefined {
    return (chatId: string) => state.chats.find(chat => chat.chatId === chatId);
  }

  @Selector([ChatState])
  static getChatByParticipantIds(state: ChatStateModel): (participantIds: string[]) => Chat | undefined {
    return (participantIds: string[]) => {
      return state.chats.find(chat => (chat.participantIds.includes(participantIds[0]) && chat.participantIds.includes(participantIds[1])));
    };
  }
}
