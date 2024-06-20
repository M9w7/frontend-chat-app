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
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { HttpErrorResponse } from '@angular/common/http'; // Import HttpErrorResponse

@Component({
  selector: 'app-start-conversation',
  standalone: true,
  imports: [
    CommonModule,
    StartConversationSearchComponent,
    StartConversationCardComponent,
    StartConversationBadgeComponent,
    UniversalBackbuttonComponent,
    ToastErrorComponent
  ],
  templateUrl: './start-conversation.component.html',
  styleUrls: ['./start-conversation.component.css']
})
export class StartConversationComponent implements OnInit {
  @Select(UserState.getMyFriendsArray) myFriends$!: Observable<Friend[]>;
  @Select(UserState.getSearchResults) searchResults$!: Observable<Friend[]>;

  public friends: Friend[] = [];
  public searchResults: Friend[] | null = null;
  public errorMessage: string = ''; // Initialize errorMessage as an empty string

  showErrorToast: boolean = false; // Initialize showErrorToast as false initially

  status : number = 404;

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
        this.searchResults = result; // Update search results normally
        this.errorMessage = ''; // Clear errorMessage if no error
        this.showErrorToast = false; // Hide error toast when no error occurs
      },
      error: (err: HttpErrorResponse) => {
        console.log('Search Error:', err);
          this.errorMessage = 'No results found for this search.';
 
          this.errorMessage = 'No results found for this search.';
        
        console.log(this.showErrorToast)
        this.showErrorToast = true; // Show error toast in both 404 and other error cases
        this.showEToast();
        console.log(this)
      }
    });
  }

  showEToast(): void {
    setTimeout(() => {
      this.showErrorToast = false; // Hide toast after 3 seconds
    }, 3000);
    console.log(this.showErrorToast)

  }
}
