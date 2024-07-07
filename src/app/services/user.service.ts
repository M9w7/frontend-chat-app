import { HttpClient, HttpParams, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Friend, User } from "../models/user.model";
import { AuthService } from "@auth0/auth0-angular";
import { catchError, map, take } from "rxjs/operators";
import { Observable, of } from "rxjs";
import { NGXLogger } from "ngx-logger";
import { environment } from "../logger.config";
import { ShowToast } from "../states/component/component.action";
import { Store } from "@ngxs/store";

@Injectable({
	providedIn: "root",
})
export class UserService {
	private apiUrl = "http://localhost:3000/api";

	constructor(
		private authService: AuthService,
		private httpClient: HttpClient,
		private store: Store,
		private logger: NGXLogger,
	) {
		// Initialize the logger with the environment configuration
		this.logger.updateConfig(environment.logger);
	}

	// Fetches user data by userId
	fetchMyUser(userId: string): Observable<User> {
		this.logger.debug("Fetching user data", { userId });
		return this.httpClient.get<User>(`${this.apiUrl}/users/${userId}`).pipe(
			catchError((error) => {
				this.logger.error("Error fetching user data", { userId, error });
				this.store.dispatch(new ShowToast("Error fetching user", "error"));
				throw error;
			}),
		);
	}

	// Fetches friends data for a given userId
	fetchMyFriends(userId: string): Observable<Friend[]> {
		this.logger.debug("Fetching friends data", { userId });
		return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`).pipe(
			catchError((error) => {
				this.logger.error("Error fetching friends data", { userId, error });
				this.store.dispatch(new ShowToast("Error fetching friends", "error"));
				throw error;
			}),
		);
	}

	// Fetches a specific friend by their ID for a given userId
	async fetchUserById(userId: string, friendId: string): Promise<Friend> {
		this.logger.debug("Fetching friend by ID", { userId, friendId });
		const myHeaders = new Headers();
		myHeaders.append("Content-Type", "application/json");

		const requestOptions: RequestInit = {
			method: "GET",
			headers: myHeaders,
		};

		try {
			const response = await fetch(`${this.apiUrl}/users/${userId}/friend/${friendId}`, requestOptions);
			if (!response.ok) {
				this.logger.error("Failed to fetch friend by ID", { userId, friendId });
				this.store.dispatch(new ShowToast("Error fetching friend", "error"));
				throw new Error("Failed to fetch friend");
			}
			const friend = await response.json();
			this.logger.debug("Fetched friend by ID", { userId, friendId, friend });
			return friend;
		} catch (error) {
			this.logger.error("Error fetching friend by ID", { userId, friendId, error });
			this.store.dispatch(new ShowToast("Error fetching friend", "error"));
			throw error;
		}
	}

	// Fetches search results for friends based on userId and optional searchString
	fetchSearchResults(userId: string, searchString?: string) {
		this.logger.debug("Fetching search results", { userId, searchString });
		let params = new HttpParams();
		if (searchString) {
			params = params.append("searchString", searchString);
		}

		return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`, { params, observe: "response" }).pipe(
			catchError((error) => {
				this.logger.error("Error fetching search results", { userId, searchString, error });
				this.store.dispatch(new ShowToast("Error fetching search results", "error"));
				throw error;
			}),
		);
	}

	// Updates user data identified by userId with provided updates
	updateMyUser(userId: string, updates: Partial<User>): Observable<User> {
		this.logger.debug("Updating user data", { userId, updates });
		const url = `${this.apiUrl}/users`;
		const body = { userId, ...updates }; // Including userId in the request body
		const headers = new HttpHeaders({
			"Content-Type": "application/json",
		});

		return this.httpClient.patch<User>(url, body, { headers, withCredentials: true }).pipe(
			catchError((error) => {
				this.logger.error("Error updating user data", { userId, updates, error });
				this.store.dispatch(new ShowToast("Error updating user data", "error"));
				throw error;
			}),
		);
	}
}
