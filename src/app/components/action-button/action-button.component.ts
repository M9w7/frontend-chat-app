import { Component, Input } from "@angular/core";

@Component({
	selector: "app-action-button",
	standalone: true,
	imports: [],
	templateUrl: "./action-button.component.html",
	styleUrl: "./action-button.component.css",
})
export class ActionButtonComponent {
	// Pass in the text, that should be visible on the button
	@Input() ButtonText: string = "";

	// Define one of the predefined Button types
	@Input() Variant: "cancel" | "danger" | "confirm" | undefined;

	// Setting the size for the button
	// Base is the default size, that gets used for the modals and so on
	// large is used within the profile component
	@Input() Size: "base" | "large" = "base";

	public size: string = "";

	ngOnInit(): void {
		// Setting different sizes for the button
		// When we want a small button, likw on the modals use the first setting
		// Else, when specified, that we want a large button, use the second setting
		if (this.Size === "base") {
			this.size = "min-w-24 py-2.5 px-5 lg:py-3 lg:px-7 text-base lg:text-base";
		} else {
			this.size = "min-w-32 py-5 px-8 lg:py-6 lg:px-10 text-base lg:text-lg";
		}
	}
}
