// Angular imports
import { AsyncPipe } from "@angular/common";
import { Component } from "@angular/core";

// Flowbite imports
import { Modal } from "flowbite";
import type { ModalOptions, ModalInterface } from "flowbite";
import type { InstanceOptions } from "flowbite";

// Model imports
import { Friend } from "src/app/models/user.model";

// Custom Components
import { AvatarComponent } from "../avatar/avatar.component";
import { OverviewNoFriendsComponent } from "../overview-no-friends/overview-no-friends.component";
import { ActionButtonComponent } from "../action-button/action-button.component";

// State imports
import { Select, Store } from "@ngxs/store";
import { UserState } from "src/app/states/user/user.state";
import { ComponentState } from "src/app/states/component/component.state";
import { CloseFavoritModal } from "src/app/states/component/component.action";
import { FavoriteActions, UserActions } from "src/app/states/user/user.actions";
import { Observable } from "rxjs";

@Component({
	selector: "app-favorite-modal",
	standalone: true,
	imports: [AvatarComponent, OverviewNoFriendsComponent, AsyncPipe, ActionButtonComponent],
	templateUrl: "./favorite-modal.component.html",
	styleUrl: "./favorite-modal.component.css",
})
export class FavoriteModalComponent {
	// Get the Friends from a user as an Observable and inject them asyncronous into the html
	@Select(UserState.getMyFriendsArray) friends$!: Observable<Friend[]>;

	// An Array to always save the favorites before any changes were made.
	// It is used to restore in case of cancel
	private favoritsBeforeModification: string[] = [];

	private modal: ModalInterface | null = null;

	constructor(private store: Store) {}

	ngOnInit() {
		// Set some modal options like background and if it is closable
		const modalOptions: ModalOptions = {
			backdrop: "dynamic",
			backdropClasses: "bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 z-40",
			closable: true,

			// When the modal get's hidden, write it to the state
			onHide: () => {
				this.store.dispatch(new CloseFavoritModal());
			},
			onShow: () => {
				console.log("modal is shown");
			},
			onToggle: () => {
				console.log("modal has been toggled");
			},
		};

		// Select the modal HTML Element
		const $modalElement: HTMLElement = document.getElementById("favorite-modal") as HTMLElement;
		const instanceOptions: InstanceOptions = {
			id: "favorite-modal",
			override: true,
		};

		// Set the class variable modal, to the initialized favorite modal
		this.modal = new Modal($modalElement, modalOptions, instanceOptions);

		// For initialization, hide the modal
		this.closeModal();

		// Subscribe to the state, and listen for actions when the modal has to be shown.
		// The modal show and hide logic is linked to state, so other components, like the add button from the favorite list component can trigger it
		this.store.select(ComponentState.getFavoriteModal).subscribe((favoritModal: boolean) => {
			if (favoritModal) {
				// When initializing, fetch the current favorites and store them in the favoritsBeforeModification Array.
				// By doing this, we have the state before any changes werde made
				this.favoritsBeforeModification = this.store.selectSnapshot(UserState.getMyUser).favorites;
				this.modal?.show();
			} else {
				this.modal?.hide();
			}
		});
	}

	/**
	 * This function pushes changes to the state, to either add or remove a friend as favorite
	 * @param index The index number of the selected friend.
	 */
	toggleFavorite(index: number) {
		// Call a function to get the user Id, by his index
		const selectedFriendId = this.getUserIdByIndex(index);
		// Call a function to decide, if the user is already a favorite or not
		const isFavorite = this.isAlreadyFavorite(selectedFriendId);

		// If the user is already a favorite, remove him as such
		// Else add him
		// Push the changes directly to the state
		if (isFavorite) {
			this.store.dispatch(new FavoriteActions.Remove(selectedFriendId));
		} else {
			this.store.dispatch(new FavoriteActions.Add(selectedFriendId));
		}
	}

	/**
	 * This function checks if a user is within the favorites array in the state.
	 * If he is, then he is already a favorite and return true. Else return false
	 * @param userId Takes in the userid
	 * @returns Boolean
	 */
	isAlreadyFavorite(userId: string) {
		const favorites = this.store.selectSnapshot(UserState.getMyUser).favorites;
		return favorites?.includes(userId);
	}

	/**
	 * Pass in the index of a user and get his user id
	 * @param index Pass in the index of a friend from the list
	 * @returns user id, as a string
	 */
	getUserIdByIndex(index: number): string {
		const friends = Object.values(this.store.selectSnapshot(UserState.getMyFriends));
		return friends[index].userId;
	}

	/**
	 * Function for closing the modal and set the favoritsBeforeModification to the current state of favorites
	 */
	closeModal() {
		if (this.modal) {
			this.modal.hide();
			this.favoritsBeforeModification = this.store.selectSnapshot(UserState.getMyUser).favorites;
		}
	}

	/**
	 * With this function, we can reset the state before we made changes to it
	 */
	restoreFavorites() {
		this.store.dispatch(new FavoriteActions.Restore(this.favoritsBeforeModification));
		// this.store.dispatch(new UserActions.UpdateMyUser({ favorites: this.favoritsBeforeModification }));
		this.closeModal();
	}

	/**
	 * Save the changes and push them to the Database
	 */
	saveFavorites() {
		this.store.dispatch(new UserActions.UpdateMyUser(this.store.selectSnapshot(UserState.getMyUser)));
		this.closeModal();
	}
}
