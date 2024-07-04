import { Component, Input } from "@angular/core";
import { Store } from "@ngxs/store";
import { UserState } from "src/app/states/user/user.state";

@Component({
	selector: "app-message-start-conversation",
	standalone: true,
	imports: [],
	templateUrl: "./message-start-conversation.component.html",
	styleUrl: "./message-start-conversation.component.css",
})
export class MessageStartConversationComponent {
	public me: string = "";
	public friend: string = "";

	constructor(private store: Store) {}

	ngOnInit(): void {
		// Select Snapshots from the state, to get the logged in username and also the selected user for beginning a new conversation
		// This two names will be used in the html to display a more personal message
		this.me = this.store.selectSnapshot(UserState.getMyUser).username;
		const friend = this.store.selectSnapshot(UserState.getSelectedFriend)?.username!;

		if (!this.friend) {
			this.friend = `with ${friend}`;
		}
	}
}
