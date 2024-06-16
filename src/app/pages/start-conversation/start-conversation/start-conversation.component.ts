import { Component, OnInit } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { SearchActions, UserActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';
import { Observable } from 'rxjs';
import { Friend } from 'src/app/models/user.model';
import { CommonModule } from '@angular/common';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { ErrorToastComponent } from 'src/app/components/error-toast/error-toast.component'; // Import ErrorToastComponent
import { StartConversationBadgeComponent } from 'src/app/components/start-conversation-badge/start-conversation-badge.component';
import { StartConversationCardComponent } from 'src/app/components/start-conversation-card/start-conversation-card.component';
import { StartConversationSearchComponent } from 'src/app/components/start-conversation-search/start-conversation-search.component';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';

@Component({
  selector: 'app-start-conversation',
  standalone: true,
  imports: [
    StartConversationSearchComponent,
    StartConversationCardComponent,
    StartConversationBadgeComponent,
    UniversalBackbuttonComponent,
    CommonModule,
    ErrorToastComponent // Declare ErrorToastComponent
  ],
  templateUrl: './start-conversation.component.html',
  styleUrls: ['./start-conversation.component.css']
})
export class StartConversationComponent implements OnInit {
  @Select(UserState.getMyFriendsArray) myFriends$!: Observable<Friend[]>;
  @Select(UserState.getSearchResults) searchResults$!: Observable<Friend[]>;

  public friends: Friend[] = [];
  public searchResults: Friend[] | null = null;
  public errorMessage: string | null = null; // Add errorMessage property

  constructor(private store: Store) {}

  ngOnInit() {
    this.myFriends$.subscribe(friends => this.friends = friends);
    this.searchResults$.subscribe(results => this.searchResults = results);
  }
  search(event: Event) {
    event.preventDefault();
    const query = (event.target as HTMLFormElement).elements.namedItem('defaultSearch') as HTMLInputElement;
    console.log('Query:', query.value);

    this.store.dispatch(new SearchActions.FetchSearchResults(query.value)).subscribe({
      next: (result: any) => {
        console.log('Search Result:', result);

        // Check if the response has an error field indicating no results
        if (result.error && result.error.includes('No results')) {
          this.errorMessage = 'No results found for this search.';
          this.searchResults = []; // Set searchResults to an empty array or null
          console.log("test")
        } else {
          this.searchResults = result; // Assign search results normally
          this.errorMessage = null; // Clear any previous error message
        }
      },
      error: (err) => {
        console.log('Search Error:', err);
        this.errorMessage = err.message || 'Failed to fetch search results';
      }
    });
  }
}
