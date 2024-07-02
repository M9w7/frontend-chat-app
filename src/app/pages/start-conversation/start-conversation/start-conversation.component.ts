import { Component, OnInit } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { SearchActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';
import { Observable } from 'rxjs';
import { Friend } from 'src/app/models/user.model';
import { CommonModule } from '@angular/common';
import { ToastErrorComponent } from 'src/app/components/toast-error/toast-error.component';
import { StartConversationBadgeComponent } from 'src/app/components/start-conversation-badge/start-conversation-badge.component';
import { StartConversationCardComponent } from 'src/app/components/start-conversation-card/start-conversation-card.component';
import { StartConversationSearchComponent } from 'src/app/components/start-conversation-search/start-conversation-search.component';
import { ToastListComponent } from 'src/app/components/toast-list/toast-list.component';
import { BackButtonComponent } from 'src/app/components/back-button/back-button.component';
import { AppHeaderComponent } from 'src/app/components/app-header/app-header.component';

@Component({
  selector: 'app-start-conversation',
  standalone: true, // Assuming this is a custom property, not a standard Angular property
  imports: [
    CommonModule,
    StartConversationSearchComponent,
    StartConversationCardComponent,
    StartConversationBadgeComponent,
    ToastErrorComponent,
    ToastListComponent,
    BackButtonComponent,
    AppHeaderComponent
  ],
  templateUrl: './start-conversation.component.html',
  styleUrls: ['./start-conversation.component.css']
})
export class StartConversationComponent implements OnInit {
  @Select(UserState.getMyFriendsArray) myFriends$!: Observable<Friend[]>; // Selects the array of user's friends from Ngxs store
  @Select(UserState.getSearchResults) searchResults$!: Observable<Friend[]>; // Selects the search results from Ngxs store

  public friends: Friend[] = []; // Initialize friends array
  public searchResults: Friend[] | null = null; // Initialize searchResults as null initially
  public errorMessage: string = ''; // Initialize errorMessage as an empty string

  showErrorToast: boolean = false; // Initialize showErrorToast as false initially

  status: number = 204; // Initialize status as 204

  constructor(private store: Store) {}

  ngOnInit() {
    // Subscribe to myFriends$ observable to update friends array
    this.myFriends$.subscribe(friends => this.friends = friends);

    // Subscribe to searchResults$ observable to update searchResults
    this.searchResults$.subscribe(results => this.searchResults = results);
  }

  // Method to handle search form submission
  search(event: Event) {
    event.preventDefault(); // Prevent default form submission
    const query = (event.target as HTMLFormElement).elements.namedItem('defaultSearch') as HTMLInputElement;
    console.log('Query:', query.value); // Log the search query

    this.store.dispatch(new SearchActions.FetchSearchResults(query.value)); // Dispatch action to fetch search results
  }

  // Method to hide error toast after 3 seconds
  showEToast(): void {
    setTimeout(() => {
      this.showErrorToast = false; // Hide toast after 3 seconds
    }, 3000);
    console.log(this.showErrorToast); // Log the current value of showErrorToast
  }
}
