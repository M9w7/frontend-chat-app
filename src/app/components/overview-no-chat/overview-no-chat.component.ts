import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { set } from "lodash";

@Component({
	selector: "app-overview-no-chat",
	standalone: true,
	imports: [],
	templateUrl: "./overview-no-chat.component.html",
	styleUrl: "./overview-no-chat.component.css",
})
export class OverviewNoChatComponent {
	public hideForm: boolean = true;

	constructor(private router: Router) {}

	// Function that navigates the user to the search site
	// It is linked to the button in the form
	public navigateToFriends() {
		this.router.navigate(["/friends"]);
	}

	ngOnInit() {
		// hideForm is used just as a timeout funciton to hide the form
		// Because due to the async processes, the parent page component overview has no chats in the first second, until data is fetched from the database
		// This threshold prevents the form to always show up during the loading process
		setTimeout(() => {
			this.hideForm = false;
		}, 50);
	}
}
