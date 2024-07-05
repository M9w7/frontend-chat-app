import { Injectable } from "@angular/core";
import { Chat, Chats } from "../models/chat.model";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { User } from "../models/user.model";
import { environment } from "@environments/environment";
import { Message } from "../models/message.model";

@Injectable({
	providedIn: "root",
})
export class ChatService {
	private apiUrl = `${environment.backendUrl}/api/chats`;

	/**
	 * Creates a new chat.
	 * @param {Chat} chat - The chat object to create.
	 * @returns {Promise<Chat>} - A promise that resolves to the created chat.
	 * @throws {Error} - Throws an error if the creation fails.
	 */
	async createChat(chat: Chat): Promise<Chat> {
		const myHeaders = new Headers();
		myHeaders.append("Content-Type", "application/json");

		const requestOptions: RequestInit = {
			method: "POST",
			headers: myHeaders,
			body: JSON.stringify(chat),
		};

		const response = await fetch(this.apiUrl, requestOptions);
		if (!response.ok) {
			throw new Error("Failed to create chat");
		}
		return await response.json();
	}

	/**
	 * Retrieves all chats for a given user.
	 * @param {string} userId - The ID of the user.
	 * @returns {Promise<Chat[]>} - A promise that resolves to an array of chats.
	 * @throws {Error} - Throws an error if the fetch fails.
	 */
	async getUserChats(userId: string): Promise<Chat[]> {
		const myHeaders = new Headers();
		myHeaders.append("accept", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		const response = await fetch(`${this.apiUrl}/${userId}`, requestOptions);
		if (!response.ok) {
			throw new Error("Failed to fetch user chats");
		}
		return await response.json();
	}

	/**
	 * Retrieves today's chats for a given user.
	 * @param {string} userId - The ID of the user.
	 * @returns {Promise<Chat[]>} - A promise that resolves to an array of today's chats.
	 * @throws {Error} - Throws an error if the fetch fails.
	 */
	async getChatsToday(userId: string): Promise<Chat[]> {
		const myHeaders = new Headers();
		myHeaders.append("accept", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		try {
			const response = await fetch(`${this.apiUrl}/today/${userId}`, requestOptions);
			if (response.status === 204) {
				return [];
			} else if (!response.ok) {
				throw new Error("Failed to fetch today chats");
			}
			return await response.json();
		} catch (error) {
			console.error("An unexpected error occurred:", error);
			throw new Error("Failed to fetch chats today");
		}
	}

	/**
	 * Retrieves older chats for a given user.
	 * @param {string} userId - The ID of the user.
	 * @returns {Promise<Chat[]>} - A promise that resolves to an array of older chats.
	 * @throws {Error} - Throws an error if the fetch fails.
	 */
	async getOlderChats(userId: string): Promise<Chat[]> {
		const myHeaders = new Headers();
		myHeaders.append("accept", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		try {
			const response = await fetch(`${this.apiUrl}/not-today/${userId}`, requestOptions);
			if (response.status === 204) {
				return [];
			} else if (!response.ok) {
				throw new Error("Failed to fetch older chats");
			}
			return await response.json();
		} catch (error) {
			console.error("An unexpected error occurred:", error);
			throw new Error("Failed to fetch older chats");
		}
	}

	/**
	 * Updates the last message of a chat.
	 * @param {string} chatId - The ID of the chat.
	 * @param {Message} lastMessage - The last message object to update.
	 * @returns {Promise<Chat>} - A promise that resolves to the updated chat.
	 * @throws {Error} - Throws an error if the update fails.
	 */
	async updateLastMessage(chatId: string, lastMessage: Message): Promise<Chat> {
		const myHeaders = new Headers();
		myHeaders.append("Content-Type", "application/json");

		const requestOptions: RequestInit = {
			method: "PUT",
			headers: myHeaders,
			body: JSON.stringify({ lastMessage }),
		};

		const response = await fetch(`${this.apiUrl}/update-last-message/${chatId}`, requestOptions);
		if (!response.ok) {
			throw new Error("Failed to update last message");
		}
		const data = await response.json();
		return data as Chat;
	}

	/**
	 * Deletes a chat.
	 * @param {string} chatId - The ID of the chat.
	 * @returns {Promise<void>} - A promise that resolves when the chat is deleted.
	 * @throws {Error} - Throws an error if the deletion fails.
	 */
	async deleteChat(chatId: string): Promise<void> {
		const myHeaders = new Headers();
		myHeaders.append("accept", "*/*");

		const requestOptions: RequestInit = {
			method: "DELETE",
			headers: myHeaders,
		};

		const response = await fetch(`${this.apiUrl}/${chatId}`, requestOptions);
		if (!response.ok) {
			throw new Error("Failed to delete chat");
		}
	}
}
