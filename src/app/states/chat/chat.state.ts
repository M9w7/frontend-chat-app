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
    let state = ctx.getState();
    let chats = [...state.chats, payload];
  
    chats = _.sortBy(chats, chat => {
      return chat.lastMessage?.timestamp ? -new Date(chat.lastMessage.timestamp).getTime() : 0;
    });
  
    ctx.patchState({ chats });
  }

  @Action(Chats.Update)
  update(ctx: StateContext<ChatStateModel>, { payload }: Chats.Update) {

    ctx.setState(
      patch<ChatStateModel>({
        chats: updateItem<Chat>(
          chat => chat.chatId === payload.chatId,
          payload.updatedChat
        )
      })
    )
  }

  @Action(Chats.FetchAll)
  fetchAll({ patchState }: StateContext<ChatStateModel>) {
    patchState({
      status: "loading"
    });

    const userId = this.store.selectSnapshot(UserState.getMyUser).userId;
    let chats = [...this.chatService.demoEndpointChats()];
    
    chats = _.sortBy(chats, chat => {
      return chat.lastMessage?.timestamp ? -new Date(chat.lastMessage.timestamp).getTime() : 0;
    });

    patchState({
      chats: chats,
      status: "success"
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


  @Action(Chats.Select)
  selectChat(ctx: StateContext<ChatStateModel>, { chatId }: Chats.Select) {
    const state = ctx.getState()
    const chat = state.chats.find(chat => chat.chatId === chatId);
    
    ctx.patchState({
      selectedChat: chat ? chat : null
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
}
