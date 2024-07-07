// Angular imports
import { AsyncPipe } from "@angular/common";
import { Component } from "@angular/core";
import { Router } from "@angular/router";

// Models
import { Friend } from "src/app/models/user.model";
import { Chat } from "src/app/models/chat.model";

// State Management
import { Subject } from "rxjs";
import { Store } from "@ngxs/store";
import { UserState } from "src/app/states/user/user.state";
import { FavoriteActions, UserActions } from "src/app/states/user/user.actions";
import { CloseDeleteModal, CloseFavoritModal, ShowToast } from "src/app/states/component/component.action";
import { ChatActions } from "src/app/states/chat/chat.actions";
import { ChatState } from "src/app/states/chat/chat.state";

// Custom Components
import { OverviewFavoriteComponent } from "../overview-favorit/overview-favorite.component";

// Third Party
import Sortable from "sortablejs";
import { NGXLogger } from "ngx-logger";

@Component({
	selector: "app-overview-favorite-list",
	standalone: true,
	imports: [AsyncPipe, OverviewFavoriteComponent],
	templateUrl: "./overview-favorite-list.component.html",
	styleUrl: "./overview-favorite-list.component.css",
})
export class OverviewFavoriteListComponent {
	// Subscribe to the state, to always keep the favorites in sync
	public favorites$ = this.store.select(UserState.getMyFavorites);
	// Reference the html element, to later init it as a sortable list
	private sortableList: HTMLElement = document.getElementById("sortable-list") as HTMLElement;
	// Class variable to store the sortable object
	private favoritSortable: Sortable | null = null;

	private destroy$ = new Subject<void>();

	constructor(
		private store: Store,
		private router: Router,
		private looger: NGXLogger
	) {}

	ngOnInit() {
		// Initialize the Sortable Object and define some settings
		this.sortableList = document.getElementById("sortable-list") as HTMLElement;
		this.favoritSortable = new Sortable(this.sortableList, {
			// Define how long the chaning animation should take. Here we have a quick animation with 150 ms
			animation: 150,

			// Here we can increase the tolerance, when the cards react to dragging
			// We currently have the problem, that on mobile direct scrolling to left and right proves to be a challenge
			// We used these parameters to increase the treshold
			// We were able to prevent immediate card dragging, when scrolling horizontally to left and right
			// But then resorting was no longer possibe or a painful experience. So we drereased the threshold again
			forceFallback: true,
			fallbackTolerance: 5,

			// When the user stops dragging the card, call the end dragging function
			onEnd: (evt) => {
				this.endDragging(evt);
			},
		});
	}

	ngOnDestroy() {
		this.destroy$.next();
		this.destroy$.complete();
	}

	/**
	 * When the user stopps dragging a card element, fetch the new order by index numbers and save the new order to the state and therefore to the database
	 * @param evt Pass in a Sortable Event
	 */
	endDragging(evt: Sortable.SortableEvent) {
		// Get the current favorites as snapshot, so we don't have another subscription
		const favorites: Friend[] = this.store.selectSnapshot(UserState.getMyFavorites);
		// From the passed in event find out where the favorites have been sorted and change the favorites object to the new order
		if (evt.oldIndex !== undefined && evt.newIndex !== undefined) {
			const movedItem = favorites.splice(evt.oldIndex, 1)[0];
			favorites.splice(evt.newIndex, 0, movedItem);
		}

		// Of every Friend, that is a favorite, get his id
		const favoriteIds: string[] = favorites.map((favorite: Friend) => favorite.userId);
		// Sync the new order to the state
		this.store.dispatch(new FavoriteActions.UpdateOrder(favoriteIds));

		// Finally send the updates to the database. By that it's always ensured, that changes are saved percistently
		let updatedUser = { ...this.store.selectSnapshot(UserState.getMyUser) };
		updatedUser.favorites = favoriteIds;
		this.store.dispatch(new UserActions.UpdateMyUser(updatedUser));
	}

	/**
	 * This function is responsible to remove the favorite from the list.
	 * Changes are submitted to the state and also directly to the database
	 * @param index pass in the index of the favorite to delete
	 */
	deleteFavorite(index: number) {
		const favorites = this.store.selectSnapshot(UserState.getMyFavorites);
		const userId = favorites[index].userId;
		this.store.dispatch(new FavoriteActions.Remove(userId));
		this.store.dispatch(new UserActions.UpdateMyUser(this.store.selectSnapshot(UserState.getMyUser)));
	}

	/**
	 * This function ensures to always navigate a user to the conversation with a favorite from the favorite list
	 * When a user deletes a chat with a favorite, the favorite is not removed as a favorite or as friend
	 * By that it can be the case, that there is no conversation between the two
	 * Then a new conversation will be opened
	 * Else we just go directly to the existing conversation
	 * @param favorite A Favorite as a Friend Object
	 */
	showChat(favorite: Friend) {
		// Dispatch the selected friend to the state, so components from the conversation page know which favorte was selected
		this.store.dispatch(new UserActions.SelectFriend({ userId: favorite.userId, friend: null }));
		// Get the Chat from the selected favorite
		const selectedChat: Chat | undefined = this.store.selectSnapshot(ChatState.getChatByParticipantIds([favorite.userId, this.store.selectSnapshot(UserState.getMyUser).userId]));
		let chatId: string | null = null;

		// If we have an existing conversation, get the id of the chat
		// Else create a new chat id
		if (selectedChat) {
			chatId = selectedChat.chatId;
		} else {
			chatId = `chat_${this.store.selectSnapshot(UserState.getMyUser).userId}_${favorite.userId}`;
		}

		// If something unexpected happens, show a Toast with an error
		if (!chatId) {
			this.looger.error("Failed to create new chat. Chat id not found", {favorite});
			this.store.dispatch(new ShowToast("Failed to create new chat. Chat id not found", "error"));
		}

		// Finally select the chat and navigate the user to the conversation page
		this.store.dispatch(new ChatActions.Select(chatId));

		// Close all modals and to make sure nothing is blocking the view
		this.store.dispatch(new CloseDeleteModal());
		this.store.dispatch(new CloseFavoritModal());

		// Navigate the user to the chat page
		this.router.navigate(["/chat"]);
	}
}
