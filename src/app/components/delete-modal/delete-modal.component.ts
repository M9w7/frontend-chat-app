import { Component } from "@angular/core";
import { Store } from "@ngxs/store";
import { InstanceOptions, Modal, ModalInterface, ModalOptions } from "flowbite";
import { Socket } from "socket.io-client";
import { Chat } from "src/app/models/chat.model";
import { ChatState } from "src/app/states/chat/chat.state";
import { CloseDeleteModal } from "src/app/states/component/component.action";
import { ComponentState } from "src/app/states/component/component.state";
import { ChatEventActions } from "src/app/states/socket/socket.actions";
import { UserState } from "src/app/states/user/user.state";
import { ActionButtonComponent } from "../action-button/action-button.component";

@Component({
	selector: "app-delete-modal",
	standalone: true,
	imports: [ActionButtonComponent],
	templateUrl: "./delete-modal.component.html",
	styleUrl: "./delete-modal.component.css",
})
export class DeleteModalComponent {
	private modal: ModalInterface | null = null;
	public chatToDelete: Chat | null = null;
	public nameOfChatToDelete: string = "";

	constructor(private store: Store) {}

	ngOnInit() {
		const modalOptions: ModalOptions = {
			// Adding a dark background, that hides elements
			// By that the element is in the foreground
			backdrop: "dynamic",
			backdropClasses: "bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 z-40",
			// The modal can be closed by clicking on the space next to it, or dedicated buttons to so
			closable: true,
			// Whenever the modal is hidden, the state gets set to closed
			onHide: () => {
				this.store.dispatch(new CloseDeleteModal());
			},
			// When the modal get's shown, get the last selected chat
			onShow: () => {
				this.chatToDelete = this.store.selectSnapshot(ChatState.getSelectedChat);
				this.nameOfChatToDelete = this.store.selectSnapshot(UserState.getSelectedFriend)?.username || "Error-Fetching-Chat-Name";
				console.log("modal is shown");
			},
			onToggle: () => {
				console.log("modal has been toggled");
			},
		};

		// Referencing the html element
		const $modalElement: HTMLElement = document.getElementById("delete-modal") as HTMLElement;
		const instanceOptions: InstanceOptions = {
			id: "delete-modal",
			override: true,
		};

		// Initialize the modal object with the settings above
		this.modal = new Modal($modalElement, modalOptions, instanceOptions);

		// When the component is initialized, close it by default
		this.closeModal();

		// Subscribe to the Component State and open or close the modal.
		// By this connection to the state management, other components can trigger the opening or closing of the modal
		this.store.select(ComponentState.getDeleteModal).subscribe((deleteModal: boolean) => {
			if (deleteModal) {
				this.modal?.show();
			} else {
				this.modal?.hide();
			}
		});
	}

	// Hide the modal
	closeModal() {
		if (this.modal) {
			this.modal.hide();
		}
	}

	// When the user clicks the confirm deletion button, then a Event is dispatched via the Socket State, and the deletion will be communicated via Socket
	// At the end close the modal
	deleteChat() {
		const payload: any = {
			chat: this.chatToDelete,
			senderId: this.store.selectSnapshot(UserState.getMyUser).userId,
			receiverId: this.store.selectSnapshot(UserState.getSelectedFriend)?.userId,
		};
		this.store.dispatch(new ChatEventActions.Delete(payload));
		this.closeModal();
	}
}
