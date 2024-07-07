import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { Store } from "@ngxs/store";
import { CloseFavoritModal } from "src/app/states/component/component.action";

@Component({
	selector: "app-overview-no-friends",
	standalone: true,
	imports: [],
	templateUrl: "./overview-no-friends.component.html",
	styleUrl: "./overview-no-friends.component.css",
})
export class OverviewNoFriendsComponent {
	constructor(
		private router: Router,
		private store: Store,
	) {}

	// Navigate to the friends search page and close the modal
	public navigateToFriends() {
		this.store.dispatch(new CloseFavoritModal());
		this.router.navigate(["/friends"]);
	}
}
