import { Injectable } from "@angular/core";
import io, { Socket } from "socket.io-client";
import { Observable } from "rxjs";
import { AuthService } from "@auth0/auth0-angular";
import { Message } from "src/app/models/message.model";
import validator from "validator";
import { Chat } from "src/app/models/chat.model";
import { Store } from "@ngxs/store";
import { MessageEventActions, SocketActions } from "../states/socket/socket.actions";
import { MessageEvent } from "../states/socket/socket.state";
import { format } from "date-fns";
import { NGXLogger } from 'ngx-logger';
import { environment } from '../logger.config';

@Injectable({
	providedIn: "root",
})
export class SocketService {
	private socket: Socket = null!;
	private userId: string = "";
	private eMail: string = "";
	private connecting: boolean = false;

	constructor(
		private authService: AuthService,
		private store: Store,
		private logger: NGXLogger
	) {
		this.authService.user$.subscribe((user) => {
			if (user && user.sub && user.email) {
				this.userId = user.sub;
				this.eMail = user.email;
				this.connect();
				this.logger.info("User ID: " + this.userId);
			}
		});
	}

	// Method to establish a connection to the socket server
	public connect(): void {
		this.logger.info("Connecting to socket");
		if (this.socket && !this.socket.disconnected) return;
		if (this.connecting) return;

		this.connecting = true;
		this.authService.idTokenClaims$.subscribe((token) => {
			if (!token) {
				this.connecting = false;
				return;
			}

			this.socket = io("http://localhost:3000", {
				transports: ["websocket"],
				query: { token: token?.__raw },
				reconnection: true,
				reconnectionAttempts: Infinity,
				reconnectionDelay: 1000,
				reconnectionDelayMax: 5000,
			});
			this.socket.on("connect", () => {
				this.connecting = false;
			});
			this.handleEvents();
		});
	}

	// Method to handle socket events
	private handleEvents(): void {
		this.socket.emit("register", { userId: this.userId, eMail: this.eMail }, (response: any) => {
			if (response.status === 201) {
				this.logger.info(response.message);
				this.store.dispatch(new SocketActions.Connected());
			} else {
				this.logger.error(response.message);
				this.store.dispatch(new SocketActions.Error(response.message));
			}
		});

		this.socket.on("disconnect", (reason: string) => {
			this.logger.info(`Socket has been disconnected. Reason: ${reason}`);
		});
	}

	// Method to send a private text message
	public sendPrivateTextMessage(newMessage: Message, callback: (response: any) => void): void {
		if (!this.isValidMessageObject(newMessage)) {
			callback({ error: "Invalid input" });
			return;
		}

		newMessage = { ...newMessage };
		newMessage.content = this.makeMessageSafe(newMessage.content);

		this.socket.emit("private text message", { newMessage }, (response: any) => {
			this.logger.info("Response:", response);
			callback(response);
		});
	}

	// Method to receive private text messages
	public receivePrivateTextMessage(): Observable<any> {
		return new Observable((observer) => {
			if (!this.socket) {
				this.logger.error("Socket is null");
				return;
			}

			this.socket.on("private text message receive", (data: any) => {
				const messageEvent: MessageEvent = {
					type: "received",
					message: data.RECEIVED_MESSAGE,
					error: null,
				};

				this.logger.warn("Received:", data);
				observer.next(data);
			});

			return () => {
				this.socket.off("private text message receive");
			};
		});
	}

	// Method to delete a chat
	public deleteChat(chat: Chat): Observable<any> {
		return new Observable((observer) => {
			this.socket.emit("deleteChat", { chat }, (response: any) => {
				if (response.status === 201) {
					observer.next(response);
				} else {
					observer.error(response);
				}
			});

			return () => {
				this.socket.off("deleteChat");
			};
		});
	}

	// Method to handle chat deletion events
	public onChatDeleted(): Observable<any> {
		return new Observable((observer) => {
			this.socket.on("chatDeleted", (data: any) => {
				observer.next(data);
			});

			return () => {
				this.socket.off("chatDeleted");
			};
		});
	}

	// Method to get the current date in a specific format
	getCurrentDate(currentDate: Date): string {
		return format(new Date(), "yyyy-MM-dd");
	}

	// Method to get the current time in a specific format
	getCurrentTime(currentDate: Date): string {
		return format(new Date(), "HH:mm:ss.SSS");
	}

	// Method to get the current timestamp
	getTimestamp(): Date {
		const currentDate: Date = new Date();
		const date: string = this.getCurrentDate(currentDate);
		const time: string = this.getCurrentTime(currentDate);
		const dateAndTime: string = `${date}T${time}Z`;
		const timestamp: Date = new Date(dateAndTime);
		this.logger.debug("timestamp", timestamp);
		return timestamp;
	}

	// Helper method to pad a number with leading zeros
	private padZero(value: number, length: number = 2): string {
		let valueString = value.toString();
		while (valueString.length < length) {
			valueString = "0" + valueString;
		}
		return valueString;
	}

	// Method to generate a unique message ID
	getMessageId(senderId: string, receiverId: string): string {
		const currentDate: Date = new Date();
		this.logger.debug("messageId", `${senderId}-${receiverId}-${this.getCurrentDate(currentDate)}-${this.getCurrentTime(currentDate)}`);
		return `${senderId}-${receiverId}-${this.getCurrentDate(currentDate)}-${this.getCurrentTime(currentDate)}`;
	}

	// Method to get the sender ID
	getSenderId(): string {
		return this.userId;
	}

	// Validation method for user IDs
	private isValidUserId(id: string): boolean {
		const parts = id.split("|");
		if (parts.length !== 2) {
			return false;
		}

		const provider = parts[0];
		const validProviders = ["google-oauth2", "auth0"];
		if (!validProviders.includes(provider)) {
			return false;
		}
		return true;
	}

	// Validation method for messages
	private isValidMessage(message: string): boolean {
		return message.length > 0 && message.length <= 10000;
	}

	// Validation method for message objects
	private isValidMessageObject(message: Message): boolean {
		if (!message.messageId || !message.senderId || !message.receiverId) {
			this.logger.error("Required fields are missing");
			return false;
		}
		if (!this.isValidUserId(message.receiverId)) {
			this.logger.error("Invalid receiver ID");
			return false;
		}
		if (!this.isValidUserId(message.senderId)) {
			this.logger.error("Invalid sender ID");
			return false;
		}
		if (message.type !== "text" && message.type !== "image") {
			this.logger.error("Invalid message type");
			return false;
		}
		if (message.type === "text" && !this.isValidTextMessage(message.content)) {
			this.logger.error("Invalid text message");
			return false;
		}
		if (message.type === "image" && !this.isValidImageUrls(message.imageUrls)) {
			this.logger.error("Invalid image URLs");
			return false;
		}
		if (!message.receiverId) {
			this.logger.error("Invalid receiver ID");
			return false;
		}
		if (!message.senderId) {
			this.logger.error("Invalid sender ID");
			return false;
		}
		if (!this.isValidMessage(message.content)) {
			this.logger.error("Invalid message");
			return false;
		}
		return true;
	}

	// Validation method for text messages
	private isValidTextMessage(text: string): boolean {
		return typeof text === "string" && text.trim().length > 0 && text.length <= 10000;
	}

	// Validation method for image URLs
	private isValidImageUrls(urls: string[]): boolean {
		const urlPattern = /^https?:\/\/[\w-]+(\.[\w-]+)+[/#?]?.*$/; // Simple URL regex
		return urls.every((url) => urlPattern.test(url));
	}

	// Method to sanitize message content
	private makeMessageSafe(message: string): string {
		return validator.escape(message);
	}
}
