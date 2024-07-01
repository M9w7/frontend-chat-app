import { CommonModule } from "@angular/common";
import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";

@Component({
	selector: "app-avatar",
	standalone: true,
	imports: [CommonModule],
	templateUrl: "./avatar.component.html",
	styleUrl: "./avatar.component.css",
})
export class AvatarComponent implements OnChanges {
	@Input() UserName: string | null | undefined = "Test";
	@Input() AvatarUrl: string | null | undefined;
	@Input() Size: "small" | "base" | "medium" | "large" = "small";

	public avatarUrl: string | null | undefined;
	public userInitials: string = "";
	public initialBackgroundColor: string = "bg-gray-700";
	public initialsColor: string = "text-gray-500";
	public sizeClass: string = "w-8 h-8";
	public svgSize: string = "w-10 h-10";
	public svgPadding: string = "pt-2";
	public initialSize: string = "text-base";

	public username: string | null = "";

	constructor() {}

	// Whenever the component changes apply the logic down below
	// Originally this was in ngOnInit, but this could result, that the user profile was not loaded correctly because auf async process.
	ngOnChanges(changes: SimpleChanges): void {
		if (changes["Size"] || changes["UserName"]) {
			this.mapSize(this.Size);
		}

		if (changes["UserName"]) {
			this.username = this.UserName || null;
			this.mapInitialsAndAvatar(this.username || "");
		}

		if (changes["AvatarUrl"]) {
			this.avatarUrl = this.AvatarUrl;
		}
	}

	/**
	 * This function sets the class variable userinitials to a maximum of two initials.
	 * @param username Pass in the username as a string
	 */
	mapInitialsAndAvatar(username: string): void {
		if (username) {
			try {
				// Convert the username to uppercase
				username = username.toUpperCase();
				// Split the username by spaces and create an array of words.
				// Use the first two words and extract the first letters from then
				// Then join the two letters
				this.userInitials = username
					.split(" ")
					.slice(0, 2)
					.map((name: string) => name[0])
					.join("");
			} catch {
				// When the split method fails, because there is only one word and no spaces, then use only the first letter
				username = username.toUpperCase();
				this.userInitials = username[0];
			}
			// Assign the extracted initials to the class variable and make them available for the html
			this.username = username;

			// Call the function for setting the avatar background color, based on the initials
			if (this.userInitials) {
				this.mapInitialToColor(this.userInitials);
			}
		}
	}

	/**
	 * This function maps the color based on the first initial with a predifined system.
	 * Names starting with letter A, will get the color pink.
	 * @param initial Takes in the two letters for the user
	 */
	mapInitialToColor(initial: string): void {
		// Define the mapping system for letter - to color
		const colorMap: { [key: string]: string } = {
			"A-C": "pink",
			"D-F": "fuchsia",
			"G-I": "purple",
			"J-L": "rose",
			"M-O": "violet",
			"P-S": "emerald",
			"T-V": "cyan",
			"W-Z": "teal",
		};

		// Map the first letter of the username, to the defined ranges in the colorMap
		// The code splits the word "A-C" into an Array -> [A, C].
		// Then it compares if the first letter of the username is equal or bigger than A, or equal and smaller than C.
		// If the username is Eric, then the logic will match in the secound attempt for "D-F"
		const group = Object.keys(colorMap).find((key) => initial.toUpperCase() >= key.split("-")[0] && initial.toUpperCase() <= key.split("-")[1]);
		if (group) {
			// When the initial mapping worked, then apply the color from the map and set how light or dark the color for the background and the initials should be displayed
			// For Eric, we would have "fuchsia-700" as background and, "fuchsia-50" for the initial "E"
			this.initialBackgroundColor = `bg-${colorMap[group]}-700`;
			this.initialsColor = `text-${colorMap[group]}-50`;
		} else {
			// IF the mapping failed because someone has a name like this: "$Eric", then fallback to default gray
			this.initialBackgroundColor = "bg-gray-700";
			this.initialsColor = "text-gray-50";
		}
	}

	/**
	 * This function, maps the size for the component, based on four predefined sizes.
	 * @param size Pass in the size, the avatar component should get
	 */
	mapSize(size: string): void {
		//Mapping the size for the rounded background of the initials
		const sizes: { [key: string]: string } = {
			small: "size-10 lg:size-12",
			base: "size-12 lg:size-14",
			medium: "size-16 lg:size-20",
			large: "size-32 lg:size-36",
		};

		//Mapping the svg size to that of the defined input size
		const svgSizes: { [key: string]: string } = {
			small: "size-12 lg:size-14",
			base: "size-14 lg:size-16",
			medium: "size-20 lg:size-24",
			large: "size-36 lg:size-40",
		};

		// To ensure, that the svg is always positioned at roughly the same position, add a padding to the top
		const svgPaddings: { [key: string]: string } = {
			small: "pt-4",
			base: "pt-4",
			medium: "pt-4",
			large: "pt-6",
		};

		// Set the text size for the initials
		const initialSizes: { [key: string]: string } = {
			small: "text-base lg:text-lg",
			base: "text-lg lg:text-xl",
			medium: "text-2xl lg:text-3xl",
			large: "text-6xl lg:text-7xl",
		};

		// Map the input value to the different map, and set the class variables, so the html can use them
		this.sizeClass = sizes[size] || "w-8 h-8";
		this.svgSize = svgSizes[size] || "w-10 h-10";
		this.svgPadding = svgPaddings[size] || "pt-2";
		this.initialSize = initialSizes[size] || "text-base";
	}
}
