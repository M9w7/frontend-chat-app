import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector, Store } from '@ngxs/store';
import { Chat } from "src/app/models/chat.model";
import { Message } from "src/app/models/message.model";
import { ChatEventActions, MessageEventActions, SocketActions } from './socket.actions';
import { SocketService } from 'src/app/services/socket.service';
import { AddMessage, MessageStream, UpdateMessage } from '../message/message.actions';
import { MessageState } from '../message/message.state';
import { UserState } from '../user/user.state';
import { ChatState } from '../chat/chat.state';
import { Chats } from '../chat/chat.actions';
import { Subscription } from 'rxjs';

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

    constructor(private store: Store, private socketService: SocketService) {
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
            console.log("Empfangene Nachricht:", data.RECEIVED_MESSAGE.textMessage)
            console.log("Empfangener Chat:", data.chatObject);
            this.store.dispatch(new MessageEventActions.Receive(data.RECEIVED_MESSAGE));
            },
            error: (error) => {
            console.error("Fehler beim Empfang der Nachricht:", error);
            }
        });

        const subscription = new Subscription();
        // subscription.add(sendSub);
        subscription.add(receiveSub);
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

    // @Action(SocketActions.Message)
    // message({ patchState }: StateContext<SocketStateModel>, { payload } : SocketActions.Message) {
    //     patchState({
    //         events: payload
    //     });

    //     console.log("Message Event Type", payload.type)
    //     console.log("Message Event message", payload.message)
    //     console.log("Message Event error", payload.error)

    //     console.log("Message Event", payload)
    //     console.log("Message Event Type", payload.type)
    //     switch (payload.type) {
    //         case "received":
    //             this.store.dispatch(new MessageEventActions.Receive(payload.message));
    //             break;
    //         case "sending":
    //             console.log("Sending Message now")
    //             this.store.dispatch(new MessageEventActions.Sending(payload.message));
    //             break;
    //         case "sent":
    //             this.store.dispatch(new MessageEventActions.Sent(payload.message));
    //             break;
    //         case "error":
    //             this.store.dispatch(new MessageEventActions.Error(payload.error? payload.error : "Error for a message event"));
    //             break;
    //     }
    // }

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
                this.store.dispatch(new ChatEventActions.Delete(payload.chat));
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
    receive(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
        console.log("Received message:", payload);
        const selectedFriend = this.store.selectSnapshot(UserState.getSelectedFriend)?.userId;
        if (selectedFriend && selectedFriend === payload.senderId) {
            this.store.dispatch(new AddMessage(payload));
        }

        if (payload.chatId) {
            let chat = this.store.selectSnapshot(ChatState.getChatById)(payload.chatId!)
            if (chat) {
                let updatedChat: Chat = { ...chat, lastMessage: payload, event: "update" };
                this.store.dispatch(new Chats.Update({ "chatId": payload.chatId!, "updatedChat": updatedChat }))
            } else {
                let newChat: Chat = {
                    chatId: payload.chatId!,
                    lastMessage: payload,
                    participantIds: [payload.senderId, payload.receiverId],
                    event: "create"
                }
                this.store.dispatch(new Chats.Add(newChat));
            }
        }
    }


    // @Action(MessageEventActions.Receive)
    // receive(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
    //     console.log("Received message:", payload);
    //     const selectedFriend = this.store.selectSnapshot(UserState.getSelectedFriend)?.userId;
    //     if (selectedFriend && selectedFriend === payload.senderId) {
    //         this.store.dispatch(new AddMessage(payload));
    //     }

    //     if (payload.chatId) {
    //         let chat = this.store.selectSnapshot(ChatState.getChatById)(payload.chatId!)
    //         if (chat) {
    //             chat.lastMessage = payload;
    //             chat.event = "update"; // Add the missing "event" property
    //             this.store.dispatch(new Chats.Update({ "chatId": payload.chatId!, "updatedChat": chat }))
    //         } else {
    //             chat = {
    //                 chatId: payload.chatId!,
    //                 lastMessage: payload,
    //                 participantIds: [payload.senderId, payload.receiverId],
    //                 event: "create" // Add the missing "event" property
    //             }
    //             this.store.dispatch(new Chats.Add(chat));
    //         }
    //         this.store.dispatch(new Chats.Update({ "chatId": payload.chatId!, "updatedChat": chat }))
    //     }
    // }


    @Action(MessageEventActions.Sending)
    sending(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
        this.store.dispatch(new AddMessage(payload));

        let newMessage = payload;
        const sendSub = this.socketService.sendPrivateTextMessage(newMessage, (response) => {
            console.log("Sendestatus der Nachricht:", response);
            console.log("Gesendete Nachricht Objekt:", response.sendingMessage,);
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
            message.sendingState = "sent";
            this.store.dispatch(new UpdateMessage(payload.messageId!, message )) // Pass the correct number of arguments to the UpdateMessage constructor
        }
        console.log("Sent message:", payload);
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
    delete(ctx: StateContext<SocketStateModel>, { payload }: { payload: Chat }) {
        console.log("Chat deleted:", payload);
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


