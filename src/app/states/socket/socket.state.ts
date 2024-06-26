import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector, Store } from '@ngxs/store';
import { Chat } from "src/app/models/chat.model";
import { Message } from "src/app/models/message.model";
import { ChatEventActions, MessageEventActions, SocketActions } from './socket.actions';
import { SocketService } from 'src/app/services/socket.service';
import { MessageState } from '../message/message.state';
import { UserState } from '../user/user.state';
import { ChatState } from '../chat/chat.state';
import { Chats } from '../chat/chat.actions';
import { Subscription } from 'rxjs';
import { set } from 'lodash';
import { MessageActions } from '../message/message.actions';
import { UserActions } from '../user/user.actions';
import { UserService } from 'src/app/services/user.service';

export type MessageEvent = {
    type: "received" | "sending" | "sent" | "error";
    message: Message;
    error: string | null;
}

export type ChatEvent = {
    type: "create" | "delete" | "update" | "error";
    chat: Chat;
    error: string | null;
}

export type SocketStateModel = {
    status: "connecting" | "connected" | "disconnected";
    subscription: Subscription | null;
    events: MessageEvent | ChatEvent;
    error: string | null;
}

const initialState: SocketStateModel = {
    status: "connecting",
    subscription: null,
    events: null!,
    error: null
}

@State<SocketStateModel>({
    name: 'socket',
    defaults: initialState
})
@Injectable()
export class SocketState {

    constructor(private store: Store, private userService: UserService, private socketService: SocketService) {
        this.store.dispatch(new SocketActions.Connect);
     }

    @Action(SocketActions.Connect)
    connect(ctx: StateContext<SocketStateModel>) {
        ctx.patchState({
            status: "connecting"
        });

        this.socketService.connect();
    }

    @Action(SocketActions.Connected)
    connected(ctx: StateContext<SocketStateModel>) {

        // Empfangen
        const receiveSub = this.socketService.receivePrivateTextMessage().subscribe({
            next: (data) => {
            this.store.dispatch(new MessageEventActions.Receive(data.RECEIVED_MESSAGE));
            },
            error: (error) => {
            console.error("Fehler beim Empfang der Nachricht:", error);
            }
        });

        // Chat löschen
        const chatDeletedSub = this.socketService.onChatDeleted().subscribe({
            next: (data) => {
                this.store.dispatch(new Chats.Delete(data.chat.chatId!));
            },
            error: (error) => {
                //TODO Toast Error
              console.error("Error receiving chat deleted notification:", error);
            }
          });
      
        const subscription = new Subscription();
        // subscription.add(sendSub);
        subscription.add(receiveSub);
        subscription.add(chatDeletedSub);
        ctx.patchState({
            subscription: subscription,
            status: "connected"
        });
    }

    @Action(SocketActions.Disconnected)
    disconnected(ctx : StateContext<SocketStateModel>) {
        if (ctx.getState().subscription) {
            ctx.getState().subscription!.unsubscribe();
            ctx.patchState({
                status: "disconnected"
            });
        } else {
            console.error("Subscription is null")
        }
    }

    @Action(SocketActions.Error)
    socketError({ patchState }: StateContext<SocketStateModel>, { payload } : SocketActions.Error ) {
        patchState({
            error: payload
        });
    }

    @Action(SocketActions.Chat)
    chat({ patchState }: StateContext<SocketStateModel>, { payload }: { payload: ChatEvent }) {
        patchState({
            events: payload
        });

        switch (payload.type) {
            case "create":
                this.store.dispatch(new ChatEventActions.Create(payload.chat));
                break;
            case "delete":
                // this.store.dispatch(new ChatEventActions.Delete(payload.chat));
                break;
            case "update":
                this.store.dispatch(new ChatEventActions.Update(payload.chat));
                break;
            case "error":
                this.store.dispatch(new ChatEventActions.Error(payload.error? payload.error : "Error for a chat event"));
                break;
        }
    }

    @Selector()
    static status(state: SocketStateModel) {
        return state.status;
    }

    @Selector()
    static events(state: SocketStateModel) {
        return state.events;
    }

    @Selector()
    static error(state: SocketStateModel) {
        return state.error;
    }


    @Action(MessageEventActions.Receive)
    async receive(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
        let friend = this.store.selectSnapshot(UserState.getSelectedFriend);
        const friendId = friend?.userId
        if (friendId && friendId === payload.senderId) {
            this.store.dispatch(new MessageActions.Add(payload));
        }

        if (payload.chatId) {
            let chat = this.store.selectSnapshot(ChatState.getChatById)(payload.chatId!)
            console.log("Chat to be updated:", chat)
            if (chat) {
                let updatedChat: Chat = { ...chat, lastMessage: payload, event: "update" };
                console.log("Updated chat:", updatedChat)
                this.store.dispatch(new Chats.Update({ "chatId": payload.chatId!, "updatedChat": updatedChat }))
            } else {
                if (!friend) {
                    this.store.dispatch(new UserActions.FetchMyFriends)
                    friend = this.store.selectSnapshot(UserState.getFriendById)(payload.senderId)
                    if (!friend) {
                        friend = await this.userService.fetchUserById(payload.receiverId, payload.senderId)
                    }
                }
                let newChat: Chat = {
                    chatId: payload.chatId!,
                    lastMessage: payload,
                    participantIds: [payload.senderId, payload.receiverId],
                    friend: friend,
                    event: "create"
                }
                this.store.dispatch(new Chats.Add(newChat));
            }
        }
    }


    @Action(MessageEventActions.Sending)
    sending(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
        this.store.dispatch(new MessageActions.Add(payload));

        let chat = this.store.selectSnapshot(ChatState.getChatById)(payload.chatId!)
        if (chat) {
            let updatedChat: Chat = { ...chat, lastMessage: payload, event: "update" };
            this.store.dispatch(new Chats.Update({ "chatId": payload.chatId!, "updatedChat": updatedChat }))
        }
        
        let newMessage = payload;
        const sendSub = this.socketService.sendPrivateTextMessage(newMessage, (response) => {
            this.store.dispatch(new MessageEventActions.Sent(newMessage));
          });
        
        if (ctx.getState().subscription) {  
            ctx.getState().subscription!.add(sendSub);
        } else {
            console.error("Subscription is null")
        }
    }

    @Action(MessageEventActions.Sent)
    sent(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
        const message = this.store.selectSnapshot(MessageState.getMessageById)(payload.messageId!)
        if (message) {
            setTimeout(() => {
            let updatedMessage: Message = { ...message, sendingState: "sent" };
            this.store.dispatch(new MessageActions.Update(payload.messageId!, updatedMessage ))
            }, 500);
        }
    }

    @Action(MessageEventActions.Error)
    error(ctx: StateContext<SocketStateModel>, { payload }: { payload: string }) {
        console.error("Error:", payload);
    }

    @Action(ChatEventActions.Create)
    create(ctx: StateContext<SocketStateModel>, { payload }: { payload: Chat }) {
        console.log("Chat created:", payload);
    }

    @Action(ChatEventActions.Delete)
    delete(ctx: StateContext<SocketStateModel>, { payload }: { payload: {"chat": Chat, "senderId": string, "receiverId": string}}) {
        console.log("Chat deleted:", payload);

        let chat: Chat = {
            chatId: payload.chat.chatId,
            participantIds: payload.chat.participantIds,
            lastMessage: null,
            event: "delete",
        };

        let socketChatObject = { ...chat, senderId: payload.senderId, receiverId: payload.receiverId };
    
    
        this.socketService.deleteChat(socketChatObject).subscribe({
            next: (response) => {
            console.log("Chat deletion response:", response);
            this.store.dispatch(new Chats.Delete(payload.chat.chatId!));
            },
            error: (error) => {
            console.error("Chat deletion failed:", error);
            // TODO: Implement Toast Error
            }
        });
          
    }

    @Action(ChatEventActions.Update)
    update(ctx: StateContext<SocketStateModel>, { payload }: { payload: Chat }) {
        console.log("Chat updated:", payload);
    }

    @Action(ChatEventActions.Error)
    chatError(ctx: StateContext<SocketStateModel>, { payload }: { payload: string }) {
        console.error("Chat error:", payload);
    }
}


