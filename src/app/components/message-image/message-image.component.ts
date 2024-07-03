import { Component, Input } from "@angular/core";

@Component({
	selector: "app-message-image",
	standalone: true,
	imports: [],
	templateUrl: "./message-image.component.html",
	styleUrl: "./message-image.component.css",
})
export class MessageImageComponent {
	// Pass in the images from the parent component and make them available to the html
	@Input() ImageUrls: string[] = [];
	public imageUrls: string[] = [];

	ngOnInit() {
		this.imageUrls = this.ImageUrls;
	}
}
