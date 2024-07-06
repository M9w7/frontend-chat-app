// Angular imports
import { Component } from "@angular/core";
import { AsyncPipe } from "@angular/common";
import { FormBuilder, Validators, FormGroup } from "@angular/forms";
import { ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";

// State Management
import { Select, Store } from "@ngxs/store";
import { Observable, Subject, distinctUntilChanged, takeUntil } from "rxjs";
import { MessageState } from "src/app/states/message/message.state";
import { filter } from "rxjs/operators";
import { UserState } from "src/app/states/user/user.state";
import { ChatState } from "src/app/states/chat/chat.state";
import { MessageEventActions } from "src/app/states/socket/socket.actions";
import { MessageActions } from "src/app/states/message/message.actions";
import { ChatActions } from "src/app/states/chat/chat.actions";
import { UserActions } from "src/app/states/user/user.actions";

// Service
import { SocketService } from "src/app/services/socket.service";

// Custom Components
import { MessageComponent } from "src/app/components/message/message.component";
import { MessageStartConversationComponent } from "src/app/components/message-start-conversation/message-start-conversation.component";
import { ToastListComponent } from "src/app/components/toast-list/toast-list.component";
import { AppHeaderComponent } from "src/app/components/app-header/app-header.component";

// Models
import { Message, MessageGroup } from "src/app/models/message.model";
import { Friend, User } from "src/app/models/user.model";

// Third Party
import { PickerComponent } from "@ctrl/ngx-emoji-mart";
import { differenceInDays, format, isToday } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { NGXLogger } from "ngx-logger";
import { ShowToast } from "src/app/states/component/component.action";

@Component({
	selector: "app-conversation",
	standalone: true,
	imports: [AsyncPipe, ReactiveFormsModule, PickerComponent, ToastListComponent, AppHeaderComponent, MessageStartConversationComponent, MessageComponent],
	templateUrl: "./conversation.component.html",
	styleUrl: "./conversation.component.css",
})
export class ConversationComponent {
	@Select(MessageState.getAllMessageGroupsAsArray) messageGroups$: Observable<MessageGroup[]> | undefined;

	private destroy$: Subject<boolean> = new Subject<boolean>();

	public friend: Friend = {} as Friend;
	public isNewConversation: boolean = false;

	public lastMessageId: string = "";
	public showScrollButton: boolean = false;
	private previousLastMessageId: string = "";

	private height: number = 0;
	public showEmojis = false;
	private marginEmoji = 48;
	public emojiPosition = `bottom-[48px]`;

	messageForm: FormGroup = this.fb.group({
		message: ["", Validators.required],
	});

	constructor(
		private router: Router,
		private store: Store,
		private fb: FormBuilder,
		private socketService: SocketService,
		private logger: NGXLogger
	) {}

	/**
	 * This is the init function to add Eventlistener for scrolling and clicking to scroll down to the last message.
	 */
	ngOnInit(): void {
		this.friend = this.store.selectSnapshot(UserState.getSelectedFriend) || ({} as Friend);
		if (!this.friend.userId) {
			this.router.navigate(["/overview"]);
		}

		this.store.select(UserState.getMyUserStatus).subscribe((status: string) => {
			if (status === "success") {
				const selectChat = this.store.selectSnapshot(ChatState.getSelectedChat);
				if (selectChat) {
					this.store.dispatch(new MessageActions.Get(selectChat.chatId));
				} else {
					this.isNewConversation = true;
					this.store.dispatch(new MessageActions.Clear());
				}
			}
		});

		window.addEventListener("scroll", this.handleScroll.bind(this));
	}

	/**
	 * This function is called after Angular has fully initialized the component's view.
	 * It subscribes to the last message id in the store and inits the scroll animation to the last message if a new message is received.
	 * It is responsble to decide whether to scroll to the last message instantly or smoothly, depending on whether the chat was just opened or is in a longer session with new messages.
	 */
	ngAfterViewChecked(): void {
		this.store
			.select(MessageState.getLastMessageId)
			.pipe(
				distinctUntilChanged(),
				takeUntil(this.destroy$),
				filter((lastMessageId: string) => lastMessageId !== this.previousLastMessageId),
			)
			.subscribe((lastMessageId: string) => {
				this.lastMessageId = lastMessageId;
				if (!this.previousLastMessageId) {
					this.scrollToLastMessage("instant");
				} else if (!this.showScrollButton) {
					this.scrollToLastMessage("smooth");
				}
				this.previousLastMessageId = lastMessageId;
			});
	}

	/**
	 * This function is called when the component is destroyed.
	 * It unsubscribes from all observables.
	 */
	ngOnDestroy(): void {
		this.destroy$.next(true);
		this.destroy$.unsubscribe();
		this.store.dispatch(new MessageActions.Clear());
		this.store.dispatch(new ChatActions.Clear());
		this.store.dispatch(new UserActions.ClearSelectedFriend());
	}

	/**
	 * This function is called when the user scrolls.
	 * It checks if the user scrolled up with a certain threshold.
	 * If thats the case, then the button to scroll to the last message is shown.
	 * Else it is hidden.
	 */
	handleScroll(): void {
		// Check if the user scrolled to the top
		if (this.height === 0) {
			this.height = window.scrollY;
		}

		if (window.scrollY < this.height - 50) {
			this.showScrollButton = true;
		} else {
			this.showScrollButton = false;
		}
	}

	/**
	 * This function works as animation to automatically scroll to the last message.
	 * Depending on whenter the chat is opened -> the scroll is instant.
	 * If a new message is received and the chat is opened -> the scroll is smooth.
	 * @param animation - The type of animation to use when scrolling to the last message
	 */
	scrollToLastMessage(animation: "instant" | "smooth"): void {
		setTimeout(() => {
			const lastMessageElement = document.querySelector(`div[msgid="${this.lastMessageId}"]`);
			lastMessageElement?.scrollIntoView({ behavior: animation });
			// console.log("scrolling to last message", this.lastMessageId)
		}, 50);
		if (window.scrollY > this.height) {
			this.height = window.scrollY;
		}
	}

	/**
	 * A function to format the date that should be displayed in the badge
	 * @param timestamp Pass in a date object
	 * @returns The formatted date text as string. Either Today; Monday - Sunday; Jul 03, 2024
	 */
	getBadgeText(timestamp: Date): string {
		const date = timestamp;
		if (isToday(date)) {
			return "Today";
		} else {
			const diffInDays = differenceInDays(new Date(), date);
			if (diffInDays > 1 && diffInDays < 7) {
				return format(date, "EEEE", { locale: enUS });
			} else {
				return format(date, "MMM dd, yyyy", { locale: enUS });
			}
		}
	}

	/**
	 * This function is responsible for sending messages via state and sockets to the backend.
	 * It gets the text from the form. It then first validates the input and then further proceeds.
	 * It generate a Message object theat then will be sent.
	 * After that it is cleaning up the form and restores it's size to the default.
	 * @returns
	 */
	sendMessage(): void {
		try {
			// Validate the Message
			if (this.messageForm.get("message")?.status === "INVALID") {
				return;
			}
			// Get Data from the state about the chat and the logged in user
			const selectedChat = this.store.selectSnapshot(ChatState.getSelectedChat);
			const myUser = this.store.selectSnapshot(UserState.getMyUser);

			// Set the ids for myself and the friend i am sending the message to
			const myId = myUser.userId;
			const receiverId = this.store.selectSnapshot(UserState.getSelectedFriend)?.userId;

			// Get the text from the input
			const text = this.messageForm.get("message")?.value;

			// Put all together to a new message object
			let newMessage: Message = {
				// Use the functions in the socket service to define the message id
				messageId: this.socketService.getMessageId(this.socketService.getSenderId(), receiverId!),
				// If we have a existing chat, use it's id. If not create a new one
				chatId: selectedChat?.chatId ? selectedChat?.chatId : `chat_${myId}_${receiverId}`,
				senderId: myId,
				receiverId: receiverId!,
				timestamp: new Date(),
				type: "text",
				content: text,
				imageUrls: [],
				sendingState: "sending",
			};

			// Send the Message
			this.store.dispatch(new MessageEventActions.Sending(newMessage));

			// In case we have a new conversation, add the new friend to the friend list of the user in the state and the database
			if (this.isNewConversation) {
				const myUser: User = this.store.selectSnapshot(UserState.getMyUser);
				const updatedUser: User = { ...myUser, friends: [...myUser.friends, receiverId!] };
				this.store.dispatch(new UserActions.UpdateMyUser(updatedUser));
				this.store.dispatch(new UserActions.AddFriend(receiverId!));
			}
			// After sending a message, we no longer have a new conversation, so set it to false, that the message for start a new conversation is hidden
			this.isNewConversation = false;
		} catch {
			if (this.isNewConversation) {
				this.logger.error("Failed to create the new chat");
				this.store.dispatch(new ShowToast("Failed to create the new chat", "error"));
			} else {
				this.logger.error("Failed to send the message");
				this.store.dispatch(new ShowToast("Failed to send the message", "error"));
			}
		}
		// Reset the Input form to it's default height and value
		this.messageForm.reset();
		this.setTextAreaHeight();
	}

	/**
	 * This function allows to show or hide the emoji table
	 */
	public toggleEmojis() {
		this.showEmojis = !this.showEmojis;
	}

	/**
	 * This function adds the clicked emoji to the message in the input field
	 * @param event A event, that is fired when user selects an emoji
	 */
	addEmoji(event: any) {
		const emojiObj = event.emoji;
		const emoji = emojiObj.native;
		this.messageForm.get("message")?.setValue(this.messageForm.get("message")?.value + " " + emoji + " ");
	}

	/**
	 * Like in What's App we want the textarea to grow to a certain limit.
	 * This is especially necessary on mobile devices.
	 * Here we calculate how much it is allowed to grow
	 */
	setTextAreaHeight() {
		const textarea = document.querySelector(".textInput") as HTMLTextAreaElement;
		textarea.style.height = ""; /* Reset the height*/
		textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
		this.emojiPosition = `bottom-[${this.marginEmoji + textarea.scrollHeight}px]`;
	}
}
