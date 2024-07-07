import { Injectable } from "@angular/core";
import { Chat } from "../models/chat.model";
import { environment } from "@environments/environment";
import { NGXLogger } from "ngx-logger";
import { Store } from "@ngxs/store";
import { ShowToast } from "../states/component/component.action";

@Injectable({
	providedIn: "root",
})
export class ChatService {
	private apiUrl = `${environment.backendUrl}/api/chats`;

	constructor(private logger: NGXLogger, private store: Store) {}

	/**
	 * Retrieves today's chats for a given user.
	 * @param {string} userId - The ID of the user.
	 * @returns {Promise<Chat[]>} - A promise that resolves to an array of today's chats.
	 * @throws {Error} - Throws an error if the fetch fails.
	 */
	async getChatsToday(userId: string): Promise<Chat[]> {
		this.logger.info("Fetching chats from today", {userId})
		const myHeaders = new Headers();
		myHeaders.append("accept", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		try {
			const response = await fetch(`${this.apiUrl}/today/${userId}`, requestOptions);
			if (response.status === 204) {
				this.logger.warn("No Today chats found", {userId})
				return [];
			} else if (!response.ok) {
				this.logger.error(`Failed to fetch Today chats. Server responded with ${response.status}`, {userId})
				this.store.dispatch(new ShowToast("Failed to fetch Chats", "error"));
			}
			return await response.json();
		} catch (error) {
			this.logger.error("An unexpected error occurred:", error);	
			this.store.dispatch(new ShowToast("Failed to fetch Chats", "error"));
			return []
		}
	}

	/**
	 * Retrieves older chats for a given user.
	 * @param {string} userId - The ID of the user.
	 * @returns {Promise<Chat[]>} - A promise that resolves to an array of older chats.
	 * @throws {Error} - Throws an error if the fetch fails.
	 */
	async getOlderChats(userId: string): Promise<Chat[]> {
		this.logger.info("Fetching older chats", {userId})
		const myHeaders = new Headers();
		myHeaders.append("accept", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		try {
			const response = await fetch(`${this.apiUrl}/not-today/${userId}`, requestOptions);
			if (response.status === 204) {
				this.logger.warn("No Older chats found", {userId})
				return [];
			} else if (!response.ok) {
				this.logger.error(`Failed to fetch Older chats. Server responded with ${response.status}`, {userId})
				this.store.dispatch(new ShowToast("Failed to fetch Chats", "error"));
			}
			return await response.json();
		} catch (error) {
			this.logger.error("An unexpected error occurred:", error);
			this.store.dispatch(new ShowToast("Failed to fetch Chats", "error"));
			return []
		}
	}
}
