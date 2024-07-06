import { Injectable } from "@angular/core";
import { State, Action, StateContext, Selector, Store } from "@ngxs/store";
import { Chat } from "src/app/models/chat.model";
import { Message } from "src/app/models/message.model";
import { ChatEventActions, MessageEventActions, SocketActions } from "./socket.actions";
import { SocketService } from "src/app/services/socket.service";
import { MessageState } from "../message/message.state";
import { UserState } from "../user/user.state";
import { ChatState } from "../chat/chat.state";
import { ChatActions } from "../chat/chat.actions";
import { Subscription } from "rxjs";
import { MessageActions } from "../message/message.actions";
import { UserActions } from "../user/user.actions";
import { UserService } from "src/app/services/user.service";

export type MessageEvent = {
	type: "received" | "sending" | "sent" | "error";
	message: Message;
	error: string | null;
};

export type ChatEvent = {
	type: "create" | "delete" | "update" | "error";
	chat: Chat;
	error: string | null;
};

export type SocketStateModel = {
	status: "connecting" | "connected" | "disconnected";
	subscription: Subscription | null;
	events: MessageEvent | ChatEvent;
	error: string | null;
};

const initialState: SocketStateModel = {
	status: "connecting",
	subscription: null,
	events: null!,
	error: null,
};

@State<SocketStateModel>({
	name: "socket",
	defaults: initialState,
})
@Injectable()
export class SocketState {
	constructor(
		private store: Store,
		private userService: UserService,
		private socketService: SocketService,
	) {}

	/////////////////////////////////// Socket Actions ///////////////////////////////////

	// Try to establish a connection to the socket via the socketservice
	@Action(SocketActions.Connect)
	connect(ctx: StateContext<SocketStateModel>) {
		// Dispatch the state connecting
		ctx.patchState({
			status: "connecting",
		});

		// Call the socketservice and establisch a connection
		this.socketService.connect();
	}

	// When we have connected to the socket, then add subscriptions to listen for incoming messages or deltion of chats
	@Action(SocketActions.Connected)
	connected(ctx: StateContext<SocketStateModel>) {
		// Receive Messages and dispatch a action that will handle it
		const receiveSub = this.socketService.receivePrivateTextMessage().subscribe({
			next: (data) => {
				this.store.dispatch(new MessageEventActions.Receive(data.RECEIVED_MESSAGE));
			},
			// If a error occurs, handle it
			error: (error) => {
				//TODO Toast Error
				console.error("Fehler beim Empfang der Nachricht:", error);
			},
		});

		// Listen for chat deletion commands from the socket and handle it
		const chatDeletedSub = this.socketService.onChatDeleted().subscribe({
			next: (data) => {
				this.store.dispatch(new ChatActions.Delete(data.chat.chatId!));
			},
			// If a error occurs, handle it
			error: (error) => {
				//TODO Toast Error
				console.error("Error receiving chat deleted notification:", error);
			},
		});

		// Add the subscriptions for receiving and deletion
		const subscription = new Subscription();
		subscription.add(receiveSub);
		subscription.add(chatDeletedSub);

		// Dispatch that the socket is connected and the application listens for changes
		ctx.patchState({
			subscription: subscription,
			status: "connected",
		});
	}

	// Stop the subscriptions to the socket
	@Action(SocketActions.Disconnected)
	disconnected(ctx: StateContext<SocketStateModel>) {
		if (ctx.getState().subscription) {
			ctx.getState().subscription!.unsubscribe();
			ctx.patchState({
				status: "disconnected",
			});
		} else {
			console.error("Subscription is null");
		}
	}

	// Handle errors
	@Action(SocketActions.Error)
	socketError({ patchState }: StateContext<SocketStateModel>, { payload }: SocketActions.Error) {
		//TODO: Integrate Toast and use this for error handling
		patchState({
			error: payload,
		});
	}

	/////////////////////////////////// Socket Selectors ///////////////////////////////////

	// These actions currently not used, but are kept in case this would change in the future

	// @Selector()
	// static status(state: SocketStateModel) {
	// 	return state.status;
	// }

	// @Selector()
	// static events(state: SocketStateModel) {
	// 	return state.events;
	// }

	// @Selector()
	// static error(state: SocketStateModel) {
	// 	return state.error;
	// }

	/////////////////////////////////// MessageEvent Actions ///////////////////////////////////

	/**
	 * Pass in the new message that has been received and handle the updates
	 * @param payload : A Message Object 
	 */
	@Action(MessageEventActions.Receive)
	async receive({}: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
		// If the user is in the chat with the person who sent the message, 
		// directly add the new message to the message state, so it shows up in the chat
		let friend = this.store.selectSnapshot(UserState.getSelectedFriend);
		const friendId = friend?.userId;
		if (friendId && friendId === payload.senderId) {
			this.store.dispatch(new MessageActions.Add(payload));
		}

		if (payload.chatId) {
			// Find the chat, to which the new message should be added
			let chat = this.store.selectSnapshot(ChatState.getChatById(payload.chatId!));
			// If the message belongs to an exisitng conversation, 
			// then update the chat to show the newly received message as last message
			if (chat) {
				let updatedChat: Chat = { ...chat, lastMessage: payload, event: "update" };
				this.store.dispatch(new ChatActions.Update({ chatId: payload.chatId!, updatedChat: updatedChat }));
			// If the message belongs to a newly started conversation add the new chat to the state.
			// This is the case, when a user is on the overview page and receives a new message from someone he currently has no conversation with.
			// Because a update from the database would require a refresh of the page, we simulate the current state of the database
			} else {
				// When the user previously had a conversation with the person and deleted then we would have the friendID
				// But if this is a completly new conversation with someone the user never wrote, we need the friend object from the database
				if (!friend) {
					// Call the backend and get a up to date list of friends 
					this.store.dispatch(new UserActions.FetchMyFriends());
					// After we have a update then check for the friend in the state 
					friend = this.store.selectSnapshot(UserState.getFriendById)(payload.senderId);
					// If we still have no friend then manually fetch him from the databse
					if (!friend) {
						friend = await this.userService.fetchUserById(payload.receiverId, payload.senderId);
					}
				}

				// Create a chat object manually
				let newChat: Chat = {
					chatId: payload.chatId!,
					lastMessage: payload,
					participantIds: [payload.senderId, payload.receiverId],
					friend: friend,
					event: "create",
				};

				// Add the new chat to the chat state
				this.store.dispatch(new ChatActions.Add(newChat));
			}
		} else {
			//TODO: implement toast / logger
			console.error("The received message has no chat id")
		}
	}


	@Action(MessageEventActions.Sending)
	sending(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
		this.store.dispatch(new MessageActions.Add(payload));

		let chat = this.store.selectSnapshot(ChatState.getChatById(payload.chatId!));
		if (chat) {
			let updatedChat: Chat = { ...chat, lastMessage: payload, event: "update" };
			this.store.dispatch(new ChatActions.Update({ chatId: payload.chatId!, updatedChat: updatedChat }));
		}

		let newMessage = payload;
		const sendSub = this.socketService.sendPrivateTextMessage(newMessage, (response) => {
			this.store.dispatch(new MessageEventActions.Sent(newMessage));
		});

		if (ctx.getState().subscription) {
			ctx.getState().subscription!.add(sendSub);
		} else {
			console.error("Subscription is null");
		}
	}

	@Action(MessageEventActions.Sent)
	sent(ctx: StateContext<SocketStateModel>, { payload }: { payload: Message }) {
		const message = this.store.selectSnapshot(MessageState.getMessageById(payload.messageId!));
		if (message) {
			setTimeout(() => {
				let updatedMessage: Message = { ...message, sendingState: "sent" };
				this.store.dispatch(new MessageActions.Update(payload.messageId!, updatedMessage));
			}, 500);
		}
	}

	@Action(MessageEventActions.Error)
	error(ctx: StateContext<SocketStateModel>, { payload }: { payload: string }) {
		console.error("Error:", payload);
	}


	@Action(ChatEventActions.Delete)
	delete(ctx: StateContext<SocketStateModel>, { payload }: { payload: { chat: Chat; senderId: string; receiverId: string } }) {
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
				this.store.dispatch(new ChatActions.Delete(payload.chat.chatId!));
			},
			error: (error) => {
				console.error("Chat deletion failed:", error);
				// TODO: Implement Toast Error
			},
		});
	}

	@Action(ChatEventActions.Error)
	chatError(ctx: StateContext<SocketStateModel>, { payload }: { payload: string }) {
		console.error("Chat error:", payload);
	}
}
