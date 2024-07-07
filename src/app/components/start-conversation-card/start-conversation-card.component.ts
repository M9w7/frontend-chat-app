import { Component, Input } from "@angular/core";
import { Friend } from "src/app/models/user.model";
import { AvatarComponent } from "../avatar/avatar.component";
import { Store } from "@ngxs/store";
import { ChatActions } from "src/app/states/chat/chat.actions";
import { UserActions } from "src/app/states/user/user.actions";
import { UserState } from "src/app/states/user/user.state";
import { Router } from "@angular/router";
import { ChatState } from "src/app/states/chat/chat.state";
import { CloseDeleteModal, CloseFavoritModal } from "src/app/states/component/component.action";

@Component({
  selector: 'app-start-conversation-card', // Custom HTML tag for this component
  standalone: true, // Indicates that this component can be used independently without being declared in a module
  imports: [AvatarComponent], // Importing the AvatarComponent to use in this component
  templateUrl: './start-conversation-card.component.html', // Path to the component's HTML template
  styleUrl: './start-conversation-card.component.css' // Path to the component's CSS styles
})
export class StartConversationCardComponent {
  @Input() friend!: Friend; // Input property to receive the friend data from the parent component

	constructor(
		private store: Store,
		private router: Router,
	) {}

  ngOnInit(): void {}

  // Method to start a new conversation
  public startConversation() {
    // Get the current user's ID from the store
    const myUserId = this.store.selectSnapshot(UserState.getMyUser).userId;
    // Dispatch an action to select the friend
    this.store.dispatch(new UserActions.SelectFriend({ userId: null, friend: this.friend }));
    
    const friendId = this.friend.userId;

    // Generate chat IDs based on user IDs
    const chatIdOne = `chat_${friendId}_${myUserId}`;
    const chatIdTwo = `chat_${myUserId}_${friendId}`;

    // Check if either chat ID exists in the store
    const IdOneExists = this.store.selectSnapshot(ChatState.getChatById(chatIdOne));
    const IdTwoExists = this.store.selectSnapshot(ChatState.getChatById(chatIdTwo));

    let selectedChat: string | null = null;
    if (IdOneExists) {
      selectedChat = chatIdOne;
    } else if (IdTwoExists) {
      selectedChat = chatIdTwo;
    } else {
      selectedChat = chatIdTwo; // Use chatIdTwo if neither exists
    }
	
    // Dispatch an action to select the chat
		this.store.dispatch(new ChatActions.Select(selectedChat));

    // Close all modals and to make sure nothing is blocking the view
		this.store.dispatch(new CloseDeleteModal());
		this.store.dispatch(new CloseFavoritModal());

		// Navigate the user to the chat page
		this.router.navigate(["/chat"]);

    // Navigate to the chat page
    this.router.navigate(['/chat']);
  }
}
