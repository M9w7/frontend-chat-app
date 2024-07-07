import { Injectable } from "@angular/core";
import { State, Action, StateContext, Store, Selector, createSelector } from "@ngxs/store";
import { Chat } from "../../models/chat.model";
import { ChatService } from "src/app/services/chat.service";
import { UserState } from "../user/user.state";
import _ from "lodash";

import { ChatActions } from "./chat.actions";
import { patch, removeItem } from "@ngxs/store/operators";
import { switchMap, forkJoin, of, catchError, skip, filter, timeout } from "rxjs";
import { UserService } from "src/app/services/user.service";
import { NGXLogger } from "ngx-logger";
import { ShowToast } from "../component/component.action";

// Define the model for the Chat State
export type ChatStateModel = {
	chats: Chat[];
	chatsToday: Chat[];
	selectedChat: Chat | null;
	status: "pending" | "loading" | "success" | "error";
};

// Set default values, the state has when initialized
const initialState: ChatStateModel = {
	chats: [],
	chatsToday: [],
	selectedChat: null,
	status: "pending",
};

// Init the state
@State<ChatStateModel>({
	name: "chat",
	defaults: initialState,
})
@Injectable()
export class ChatState {
	constructor(
		private userService: UserService,
		private chatService: ChatService,
		private store: Store,
		private logger: NGXLogger
	) {}

	/////////////////////////////////// Actions ///////////////////////////////////
	/**
	 * Adding a conversation to the today array of chats. It is called, when a older conversation get's a new update,
	 * or the user starts a new conversation
	 * @param payload From Actions, a Chat Object is expected
	 */
	@Action(ChatActions.Add)
	async add({ patchState, getState }: StateContext<ChatStateModel>, { payload }: ChatActions.Add) {
		this.logger.info("Adding new Chat", {payload})
		try {
			const state = getState();
			const newChats = await this.processChats([payload]);
			const newChat = newChats[0];
			const chatsToday = [newChat, ...state.chatsToday];
			patchState({
				chatsToday: chatsToday,
			});
		} catch (error) {
			const errMsg: string = "Failed to Add new Chat"
			const context: Chat = payload
			this.store.dispatch(new ChatActions.Error(errMsg, context))
		}
	}

	/**
	 * This function updates a chat when a new message is sent or received
	 * @param payload From Actions, {updatedChat: Chat, chatId: string} is expected
	 */
	@Action(ChatActions.Update)
	update({ setState, getState }: StateContext<ChatStateModel>, { payload }: ChatActions.Update) {
		this.logger.info("Update Chat State", {payload})
		try {
			setState(
				patch<ChatStateModel>({
					// If the exisiting chat is in older chats, remove it
					chats: removeItem<Chat>((chat) => chat.chatId === payload.chatId),
					// Put the updated chat first, copy existing chat array but exclude the existing item
					// If the chat is newly created this would also work
					chatsToday: [payload.updatedChat, ...getState().chatsToday.filter((chat) => chat.chatId !== payload.chatId)],
				}),
			);
		} catch (error) {
			const errMsg: string = "Failed to Add new Chat"
			const context: any = payload
			this.store.dispatch(new ChatActions.Error(errMsg, context))
		}
	}


	/**
	 * Here we fetch our chats from the database and push them to the state
	 * The function is executed when the app first loads, and whenever the user goes back to the overview page
	 */
	@Action(ChatActions.Get)
	get({ patchState, dispatch, getState }: StateContext<ChatStateModel>) {
		this.logger.info("Fetching Chats from user")
		patchState({ status: "loading" });

		// Subscribe to the user status and wait for it to successfully fetch the user first
		// Because we need the user id, to fetch the chats
		this.store
			.select(UserState.getMyUserStatus)
			.pipe(
				// Filter out all update that are not success
				filter((status: string) => status === "success"),
				// Fetch both endpoints and return retults
				switchMap((status: string) => {
					if (status === "success") {
						// Once we have the user id, simultaniously fetch both chats for today and older
						// When the action is successfull, return the values
						const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
						return forkJoin({
							chatsToday: this.chatService.getChatsToday(myUserId),
							olderChats: this.chatService.getOlderChats(myUserId),
						});
					}
					// If something unexpected happens, return empty Arrays
					return of({ chatsToday: [], olderChats: [] });
				}),
				// When the response is not 2xx, then dispatch an error
				catchError((error) => {
					const errMsg: string = "Unexpected Error when fetching chats"
					dispatch(new ChatActions.Error(errMsg));
					return of({ chatsToday: [], olderChats: [] });
				}),
			)
			// Subscribe to the changes from the fetch
			.subscribe(async ({ chatsToday, olderChats }) => {
				// If everything worked as expected then dispatch the results to the state
				if (chatsToday && olderChats && getState().status !== "error") {
					patchState({
						chatsToday: await this.processChats(chatsToday),
						chats: await this.processChats(olderChats),
						status: "success",
					});
					dispatch(new ChatActions.Success());
				}
			});
	}

	/**
	 * Delete a chat from the state
	 * @param chatId: Pass in the chat id as a string
	 */
	@Action(ChatActions.Delete)
	delete({ setState }: StateContext<ChatStateModel>, { chatId }: ChatActions.Delete) {
		this.logger.info("Deleting Chat", {chatId})
		try {
			setState(
				// Check for both Today and older if they include the chat with the give id and remove it
				patch<ChatStateModel>({
					chatsToday: removeItem<Chat>((chat) => chat.chatId === chatId),
					chats: removeItem<Chat>((chat) => chat.chatId === chatId),
				}),
			);
		} catch (error) {
			const errMsg: string = "Failed to Delete Chat"
			const context: any = chatId
			this.store.dispatch(new ChatActions.Error(errMsg, context))
		}
	}

	/**
	 * Set the selected state globally, so components know which data to fetch and display
	 * @param chatId: Pass in the chat id of the chat that should be marked as selected
	 */
	@Action(ChatActions.Select)
	selectChat({ patchState, getState }: StateContext<ChatStateModel>, { chatId }: ChatActions.Select) {
		this.logger.info("Selecting Chat", {chatId})
		try {
			const state = getState();
			let chat = state.chatsToday.find((chat) => chat.chatId === chatId);
			if (!chat) {
				chat = state.chats.find((chat) => chat.chatId === chatId);
			}

			patchState({
				selectedChat: chat ? chat : null,
			});
		} catch (error) {
			const errMsg: string = "Selecting Chat failed"
			const context: any = chatId
			this.store.dispatch(new ChatActions.Error(errMsg, context))
		}
	}

	@Action(ChatActions.Clear)
	clearSelectedChat({ patchState }: StateContext<ChatStateModel>) {
		patchState({
			selectedChat: null,
		});
	}

	@Action(ChatActions.Error)
	error({patchState}: StateContext<ChatStateModel>, {payload, context}: ChatActions.Error) {
		this.logger.error(`${payload}`, {context})
		this.store.dispatch(new ShowToast(`${payload}`, "error"));
		patchState({
			status: "error"
		});
	}

	/////////////////////////////////// Selectors ///////////////////////////////////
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

	/**
	 * Find and return the chat by a given id
	 * @param chatId Pass in the id of the chat we want to return
	 * @returns Chat object or undefined
	 */
	static getChatById(chatId: string) {
		return createSelector([ChatState], (state: ChatStateModel): Chat | undefined => {
			let chat = state.chatsToday.find((chat) => chat.chatId === chatId);
			if (!chat) {
				chat = state.chats.find((chat) => chat.chatId === chatId);
			}
			return chat;
		});
	}

	/**
	 * Find and return a chat, by passing in the participants
	 * @param participantIds Pass in the participants in the chat as a string array
	 * @returns Chat object or undefined
	 */
	static getChatByParticipantIds(participantIds: string[]) {
		return createSelector([ChatState], (state: ChatStateModel): Chat | undefined => {
			let chat = state.chatsToday.find((chat) => chat.participantIds.includes(participantIds[0]) && chat.participantIds.includes(participantIds[1]));
			if (!chat) {
				chat = state.chats.find((chat) => chat.participantIds.includes(participantIds[0]) && chat.participantIds.includes(participantIds[1]));
			}
			return chat;
		});
	}

	@Selector([ChatState])
	static getStatus(state: ChatStateModel): string {
		return state.status;
	}

	/////////////////////////////////// Helper ///////////////////////////////////
	/**
	 * This function takes in the array of chats and add the friend attribute to them
	 * When a friend is not yet added to the user in the database, then fetch the friend manually to always ensure, that the friend object is filled
	 * @param chats Pass in an Array of Chat objects, to alter for the state
	 * @returns An array of chats
	 */
	private async processChats(chats: Chat[]): Promise<Chat[]> {
		// Get the userid
		const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
		const chatPromises = chats.map(async (chat) => {
			// Find out the friend id
			const friendId = chat.participantIds.find((id) => id !== myUserId);
			// Get the friend object by id from our state
			let friend = friendId ? this.store.selectSnapshot(UserState.getFriendById)(friendId) : null;
			// If the friend is not yet included, then fetch him manually
			if (!friend && friendId) {
				friend = await this.userService.fetchUserById(myUserId, friendId);
				// Add the friend to the chat
				return { ...chat, friend };
			} else if (!friend && !friendId) {
				const errMsg: string = "Friend Id not extracted"
				this.store.dispatch(new ChatActions.Error(errMsg));
			}
			// Add the friend
			return { ...chat, friend };
		});

		// Wait for the async data to be processed
		const resolvedChats = await Promise.all(chatPromises);

		// Finally sort all chats
		const sortedChats = _.sortBy(resolvedChats, (chat) => {
			return chat.lastMessage?.timestamp ? -new Date(chat.lastMessage.timestamp).getTime() : 0;
		});

		// Return the processed chats
		return sortedChats;
	}
}
