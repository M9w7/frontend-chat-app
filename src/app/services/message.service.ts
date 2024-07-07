import { Injectable } from "@angular/core";
import { Message } from "../models/message.model";
import { environment } from "@environments/environment";
import { NGXLogger } from "ngx-logger";
import { Store } from "@ngxs/store";
import { ShowToast } from "../states/component/component.action";

@Injectable({
	providedIn: "root",
})
export class MessageService {
	private apiUrl = `${environment.backendUrl}/api/messages`;

	constructor(private logger: NGXLogger, private store: Store) {}

	/**
	 * Fetch messages for a defined chat, from the backend
	 * @param chatId : Pass in the chat, for which we should fetch messages
	 * @returns : An Array of Messages as a Promise
	 */
	async getChatMessages(chatId: string): Promise<Message[]> {
		this.logger.info("Fetching messages", {chatId})

		const myHeaders = new Headers();
		myHeaders.append("accept", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		try {
			const response = await fetch(`${this.apiUrl}/${chatId}`, requestOptions);
			if (!response.ok) {
				this.logger.error(`Failed to fetch Messages. Server responded with ${response.status}`, {chatId})
				this.store.dispatch(new ShowToast("Failed to fetch Messages", "error"));
			}
			return await response.json();
		} catch (error) {
			this.logger.error("An unexpected error occurred:", error);	
			this.store.dispatch(new ShowToast("Failed to fetch Messages", "error"));
			return []
		}
	}
}
