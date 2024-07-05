import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { Store } from "@ngxs/store";
import { ChatActions } from "src/app/states/chat/chat.actions";

@Component({
	selector: "app-back-button",
	standalone: true,
	imports: [],
	templateUrl: "./back-button.component.html",
	styleUrl: "./back-button.component.css",
})
export class BackButtonComponent {
	constructor(
		private router: Router,
		private store: Store,
	) {}

	goBack() {
		this.router.navigate(["/overview"]);
		this.store.dispatch(new ChatActions.Select(""));
	}
}
