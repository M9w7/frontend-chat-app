import { Injectable } from "@angular/core";
import { Action, Selector, State, StateContext, Store, createSelector } from "@ngxs/store";
import { MessageService } from "src/app/services/message.service";
import { Message, MessageGroup, createMessageGroup } from "src/app/models/message.model";
import { UserState } from "../user/user.state";
import { MessageActions } from "./message.actions";
import { isSameDay } from "date-fns";
import { NGXLogger } from "ngx-logger";
import _ from "lodash";

export type MessageStateModel = {
	messageGroups: { [groupId: string]: MessageGroup };
	messageIndex: { [messageId: string]: string };
	lastMessageId: string;
	status: "pending" | "loading" | "success" | "error";
	error: string | null;
};

const initialState: MessageStateModel = {
	messageGroups: {},
	messageIndex: {},
	lastMessageId: "",
	status: "pending",
	error: null,
};

@State<MessageStateModel>({
	name: "messageState",
	defaults: initialState,
})
@Injectable()
export class MessageState {
	private myId: string = "";

	constructor(
		private messageService: MessageService,
		private store: Store,
		private logger: NGXLogger
	) {
		this.store
			.select((state) => state.userState.user)
			.subscribe((user) => {
				this.myId = user?.userId ?? "";
			});
	}

	@Action(MessageActions.Get)
	loadMessages(ctx: StateContext<MessageStateModel>, { payload }: MessageActions.Get) {
		this.logger.info("Fetching messages", { chatId: payload });
		ctx.setState(initialState);

		ctx.patchState({
			status: "loading",
		});

		try {
		const myId: string = this.store.selectSnapshot(UserState.getMyUser).userId;
		this.messageService
			.getChatMessages(payload)
			.then((messages: Message[]) => {
				const sortedMessages = _.sortBy(messages, (message) => new Date(message.timestamp).getTime());
				sortedMessages.forEach((message) => {
					this.handleMessage(ctx, myId, message);
				});
			})
			.then(() => {
				this.store.dispatch(new MessageActions.Success());
			})
			.catch((error) => ctx.dispatch(new MessageActions.Error("Failed fetching messages", error)));
		} catch (error) {
			ctx.dispatch(new MessageActions.Error("Unexpected error", error));
		}

	}

	@Action(MessageActions.Add)
	addMessage(ctx: StateContext<MessageStateModel>, { payload }: MessageActions.Add) {
		this.logger.info("Adding message", { payload });
		try {
			const myId: string = this.store.selectSnapshot(UserState.getMyUser).userId;
			this.handleMessage(ctx, myId, payload);
		} catch (error) {
			ctx.dispatch(new MessageActions.Error("Unexpected error", error));
		}
	}

	@Action(MessageActions.Update)
	updateMessage({ getState, patchState, dispatch }: StateContext<MessageStateModel>, { messageId, updates }: MessageActions.Update) {
		this.logger.info("Updating message", { messageId, updates });

		try {
			const state = getState();
			if (Object.keys(state.messageGroups).length > 0) {
				const groupId = state.messageIndex[messageId];
				const group = state.messageGroups[groupId];
				if (!group) {
					throw new Error(`Group not found for message with id ${messageId}`);
				}
				const messageIndex = group.messages.findIndex((msg: Message) => msg.messageId === messageId);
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
		} catch (error) {
			dispatch(new MessageActions.Error("Unexpected error", error));
		}
	}

	@Action(MessageActions.Error)
	error({ patchState }: StateContext<MessageStateModel>, { payload, context }: MessageActions.Error) {
		this.logger.error(payload, context);
		patchState({
			status: "error",
			error: payload,
		});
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
	static getAllMessageGroupsAsArray(state: MessageStateModel): MessageGroup[] {
		return Object.values(state.messageGroups);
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

	static getMessageGroupById(groupId: string) {
		return createSelector([MessageState], (state: MessageStateModel): MessageGroup | undefined => {
			return state.messageGroups?.[groupId];
		});
	}

	static getMessageById(messageId: string) {
		return createSelector([MessageState], (state: MessageStateModel): Message | undefined => {
			const groupId = state.messageIndex[messageId];
			return state.messageGroups?.[groupId]?.messages.find((msg) => msg.messageId === messageId);
		});
	}

	/**
	 * A helper function, that decides how to handle a message.
	 * It checks if the message should be added to an existing group or if a new group should be created based on a time difference.
	 * @param ctx Pass in the state context
	 * @param myId The user's ID
	 * @param message The message that should be mapped to a message group
	 */
	private handleMessage(ctx: StateContext<MessageStateModel>, myId: string, message: Message) {
		try {
			const state = ctx.getState();
			const lastGroupId: string =
				Object.keys(state.messageGroups)
					.sort((a, b) => parseInt(a) - parseInt(b))
					.pop()
					?.toString() ?? "";
			let lastGroup = state.messageGroups[lastGroupId!];
	
			if (!state.messageGroups || !lastGroup) {
				// Erstellt die erste Message-Gruppe
				const displayBadge: Boolean = true;
				this.createNewGroup(ctx, state, myId, "0", message, displayBadge);
			} else {
				const timestamp: Date = new Date(message.timestamp);
				const previousTimestamp: Date = new Date(lastGroup.endTimestamp);
				const timeDiff = Math.abs((timestamp.getTime() - previousTimestamp.getTime()) / (1000 * 60));
	
				if (timeDiff < 2 && message.senderId === lastGroup.messages[0].senderId) {
					// Fügt die Nachricht zur letzten Gruppe hinzu
					const displayBadgeLastGroup = lastGroup.displayBadge!
					this.updateLastGroup(ctx, state, lastGroupId, lastGroup, message, displayBadgeLastGroup);
				} else {
					// Erstellt eine neue Gruppe
					const newGroupId = (parseInt(lastGroupId) + 1).toString();
					const displayBadge: Boolean = !this.areDatesOnTheSameDay(timestamp, previousTimestamp);
					this.createNewGroup(ctx, state, myId, newGroupId, message, displayBadge);
				}
			}
		} catch (error) {
			ctx.dispatch(new MessageActions.Error("Unexpected error", error));
		}
	}

	/**
	 * Create a new message group and add it to the state
	 * @param ctx Pass in the state context
	 * @param state Pass in the current state
	 * @param myId The user's ID
	 * @param groupId The id of the message group
	 * @param payload the message itself
	 * @param displayBadge boolean to display the badge or not
	 */
	private createNewGroup(ctx: StateContext<MessageStateModel>, state: MessageStateModel, myId: string, groupId: string, payload: Message, displayBadge: Boolean) {
		const newGroup = createMessageGroup(myId, groupId, payload, displayBadge);
		ctx.patchState({
			messageGroups: { ...state.messageGroups, [groupId]: newGroup },
			messageIndex: { ...state.messageIndex, [payload.messageId]: groupId },
			lastMessageId: payload.messageId,
		});
	}

	/**
	 * Update the last group with the new message. Add the update to the state
	 * @param ctx Pass in the state context
	 * @param state Pass in the current state
	 * @param lastGroupId The id of the last message group
	 * @param lastGroup The last message group
	 * @param payload The message itself
	 * @param displayBadge boolean to display the badge or not
	 */
	private updateLastGroup(ctx: StateContext<MessageStateModel>, state: MessageStateModel, lastGroupId: string, lastGroup: MessageGroup, payload: Message, displayBadge: Boolean) {
		let updatedLastGroup = {
			...lastGroup,
			messages: [...lastGroup.messages, payload],
			endTimestamp: payload.timestamp,
			displayBadge: displayBadge,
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

	/**
	 * Checks if two provided dates are from the same day or not
	 *
	 * @param date1 First Date
	 * @param date2 Second Date
	 * @returns `true`, if both dates are from the same day, else `false`.
	 */
	private areDatesOnTheSameDay(date1: Date, date2: Date): boolean {
		return isSameDay(date1, date2);
	}
}
