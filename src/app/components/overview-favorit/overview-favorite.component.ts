import { Component, Input } from "@angular/core";
import { Friend } from "src/app/models/user.model";
import { AvatarComponent } from "../avatar/avatar.component";
import { Store } from "@ngxs/store";
import { ShowFavoritModal } from "src/app/states/component/component.action";

@Component({
	selector: "app-overview-favorite",
	standalone: true,
	imports: [AvatarComponent],
	templateUrl: "./overview-favorite.component.html",
	styleUrl: "./overview-favorite.component.css",
})
export class OverviewFavoriteComponent {
	// Pass in the index of the component. This will be used for as an id in the html and later for resorting the favorites
	// By default, the index is -1, so it can be identified as error
	@Input() Index: number = -1;

	// Pass in data about the Friend you want to display as a favorites
	@Input() Favorit: Friend = {} as Friend;

	// If all favorites are shown, then Last will be true and the Add Favorite Card will be shown, which can trigger the favorite modal
	@Input() Last: boolean = false;

	constructor(private store: Store) {}

	ngOnInit() {}

	// Split names by spaces and get the first name for displaying the favorite
	// Eric Bernet -> Eric ; Eric_Bernet -> Eric_Bernet
	getShortName(name: string): string {
		return name.split(" ")[0];
	}

	// Show the modal, by dispatching it to the component state
	toogleModal() {
		this.store.dispatch(new ShowFavoritModal());
	}
}
