// Angular imports
import { Component, Input } from "@angular/core";
import { Router } from "@angular/router";
import { AsyncPipe } from "@angular/common";

// Statemanagement
import { Select, Store } from "@ngxs/store";
import { UserState } from "src/app/states/user/user.state";

// RXJS imports
import { Observable } from "rxjs";

// Models
import { User, Friend } from "src/app/models/user.model";

// Components 
import { BackButtonComponent } from "../back-button/back-button.component";
import { AvatarComponent } from "../avatar/avatar.component";


@Component({
	selector: "app-app-header",
	standalone: true,
	imports: [BackButtonComponent, AvatarComponent, AsyncPipe],
	templateUrl: "./app-header.component.html",
	styleUrl: "./app-header.component.css",
})
export class AppHeaderComponent {
  // Input variables for the component
  // Page decides what header design is returned
  // Tile is for displaying the page title
	@Input() Page: "overview" | "chat" | "friends" | "profile" | null = null;
	@Input() Title: string = "";

  // Variables for the html
	public username: string = "";
	public avatarUrl: string = "";
	public friend: Friend | null = null;

  // Selecting to Statemanagement.
  // Fetching the user, to pass the values to the avatar component
  // Selected Friend, to display the selected friend on the chat page
	@Select(UserState.getMyUser) myUser$!: Observable<User>;
	@Select(UserState.getSelectedFriend) selectedFriend$!: Observable<Friend | null>;

	constructor(
		private router: Router,
		private store: Store,
	) {}

  /**
   * Init funciton
   * This logic is always executed, when the component is initialized
   */
	ngOnInit(): void {

    // Subscribe to the user state and wait for it to successfully fetch user data
    // When the data is fetched, define the username and the avatarurl, to pass the informatino to the avatar component in the html
		this.myUser$.subscribe((myUser: User) => {
			const status = this.store.selectSnapshot(UserState.getMyUserStatus);
			if (status === "success") {
				this.username = myUser.username;
				this.avatarUrl = myUser.avatar;
			}
		});
	}

  // Function that is triggered, when clicking on the plus symbol button on the overview page
	public goToFriends() {
		this.router.navigate(["/friends"]);
	}

  // Function that navigates the user to the profile page. Also linked via onclick event on the overview page
	public goToProfile() {
		this.router.navigate(["/profile"]);
	}
}
