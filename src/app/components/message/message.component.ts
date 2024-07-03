// Angular imports
import { AsyncPipe, DatePipe } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";

// State Management
import { Store } from "@ngxs/store";
import { Observable, Subject } from "rxjs";
import { MessageState } from "src/app/states/message/message.state";

// Custom Components
import { MessageImageComponent } from "../message-image/message-image.component";
import { AvatarComponent } from "../avatar/avatar.component";

// Models
import { MessageGroup } from "src/app/models/message.model";

@Component({
	selector: "app-message",
	standalone: true,
	imports: [DatePipe, MessageImageComponent, AvatarComponent, AsyncPipe],
	templateUrl: "./message.component.html",
	styleUrl: "./message.component.css",
})
export class MessageComponent implements OnInit {
	private destroy$: Subject<boolean> = new Subject<boolean>();

	// Define inputs from parent component
	@Input() GroupId: string = "";
	@Input() UserName: string | undefined = "";
	@Input() AvatarUrl: string | undefined = "";

	// Define Variable for the message group if a single instance from this comnponent
	messageGroup$: Observable<MessageGroup | undefined> = {} as Observable<MessageGroup>;

	constructor(private store: Store) {}

	ngOnInit(): void {
		// When initialized subscribe to the state and call a selector function that returns a single messagegroup for this very instance by the group id, passed in from the parent component
		this.messageGroup$ = this.store.select(MessageState.getMessageGroupById(this.GroupId));
	}

	ngOnDestory(): void {
		// When the component is no longer used, desubscribe from the state
		this.destroy$.next(true);
		this.destroy$.unsubscribe();
	}
}
