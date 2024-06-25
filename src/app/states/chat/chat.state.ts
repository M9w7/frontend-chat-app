import { Injectable } from '@angular/core';
import { State, Action, StateContext, Store, Select, Selector } from '@ngxs/store';
import { Chat} from '../../models/chat.model';
import { ChatService } from 'src/app/services/chat.service';
import { UserState, UserStateModel } from '../user/user.state';
import _ from 'lodash';

import { Chats } from './chat.actions';
import { append, patch, removeItem, updateItem } from '@ngxs/store/operators';
import { switchMap, forkJoin, of, catchError, skip } from 'rxjs';

export type ChatStateModel = {
  chats: Chat[];
  chatsToday: Chat[]
  selectedChat: Chat | null;
  status: "pending" | "loading" | "success" | "error";
}

const initialState: ChatStateModel = {
  chats: [],
  chatsToday: [],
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
    const chatsToday = [payload, ...state.chatsToday]
    ctx.patchState({
      chatsToday: chatsToday
    })
  }

@Action(Chats.Update)
update(ctx: StateContext<ChatStateModel>, { payload }: Chats.Update) {
  this.chatService.updateLastMessage(payload.chatId, payload.updatedChat.lastMessage!)
    .then((response: Chat) => {
      const updatedChat: Chat = this.processChats([response])[0];
      ctx.setState(
        patch<ChatStateModel>({
          chats: updateItem<Chat>(
            chat => chat.chatId === payload.chatId,
            updatedChat
          ),
          chatsToday: updateItem<Chat>(
            chatToday => chatToday.chatId === payload.chatId,
            updatedChat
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

// @Action(Chats.Get)
// get({ patchState }: StateContext<ChatStateModel>) {

//   patchState({
//     status: "loading"
//   });
  
//   this.store.select(UserState.getMyUserStatus).subscribe((status: string) => {
//     if (status === 'success') {
//       const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
//       this.chatService.getChatsToday(myUserId)
//       .then(chatsToday => {
//         return chatsToday = this.processChats(chatsToday);
//       })
//       .then(chatsToday => {
//         patchState({
//           chatsToday: chatsToday!,
//         });
//       })
//       this.chatService.getOlderChats(myUserId)
//         .then(chats => {
//           return this.processChats(chats);
//         })
//         .then(processedChats => {
//           patchState({
//             chats: processedChats,
//             status: "success",
//           });
//           console.log("Received Chats", processedChats);  
//         })
//       .catch((error) => {
//         console.error(error);
//         patchState({
//           status: "error",
//         });
//       }); 
//     }
//   });
// }

@Action(Chats.Get)
get({ patchState }: StateContext<ChatStateModel>) {
  patchState({ status: "loading" });

  this.store.select(UserState.getMyUserStatus).pipe(
    switchMap((status: string) => {
      if (status === 'success') {
        const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
        return forkJoin({
          chatsToday: this.chatService.getChatsToday(myUserId),
          olderChats: this.chatService.getOlderChats(myUserId)
        });
      }
      return of({ chatsToday: [], olderChats: [] }); // Keine Aktion, wenn der Status nicht 'success' ist
    }),
    skip(1),
    catchError(error => {
      console.error(error);
      patchState({ status: "error" });
      return of({ chatsToday: [], olderChats: [] });
    })
  ).subscribe(({ chatsToday, olderChats }) => {
    if (chatsToday && olderChats) {
      patchState({
        chatsToday: this.processChats(chatsToday),
        chats: this.processChats(olderChats),
        status: "success"
      });

      this.store.dispatch(new Chats.Success());
    }
  });
}


private processChats (chats: Chat[]) {
  const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
  chats = chats.map(chat => {
    const friendId = chat.participantIds.find(id => id !== myUserId);
    const friend = friendId ? this.store.selectSnapshot(UserState.getFriendById)(friendId) : null;
    return { ...chat, friend };
  });

  chats = _.sortBy(chats, chat => {
    return chat.lastMessage?.timestamp ? -new Date(chat.lastMessage.timestamp).getTime() : 0;
  });

  return chats;

}

  @Action(Chats.Delete)
  delete(ctx: StateContext<ChatStateModel>, { chatId }: Chats.Delete) {

    ctx.setState(
      patch<ChatStateModel>({
        chatsToday: removeItem<Chat>(chat => chat.chatId === chatId),
        chats: removeItem<Chat>(chat => chat.chatId === chatId)
      })
    );
  }

  //TODO: Implement Success and Error with the Toast Service

  @Action(Chats.Select)
  selectChat(ctx: StateContext<ChatStateModel>, { chatId }: Chats.Select) {
    const state = ctx.getState()
    let chat = state.chatsToday.find(chat => chat.chatId === chatId);
    if (!chat) {
      chat = state.chats.find(chat => chat.chatId === chatId);
    }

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
  static getChatsToday(state: ChatStateModel): Chat[] {
    return state.chatsToday;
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
    return (chatId: string) => {
      let chat = state.chatsToday.find(chat => chat.chatId === chatId);
      if (!chat) {
        chat = state.chats.find(chat => chat.chatId === chatId);
      }
      return chat;
    }
  }

  @Selector([ChatState])
  static getChatByParticipantIds(state: ChatStateModel): (participantIds: string[]) => Chat | undefined {
    return (participantIds: string[]) => {
      let chat = state.chatsToday.find(chat => (chat.participantIds.includes(participantIds[0]) && chat.participantIds.includes(participantIds[1])));
      if (!chat) {
        chat = state.chats.find(chat => (chat.participantIds.includes(participantIds[0]) && chat.participantIds.includes(participantIds[1])));
      }
      return chat;
    };
  }

  @Selector([ChatState])
  static getStatus(state: ChatStateModel): string {
    return state.status;
  }


}
