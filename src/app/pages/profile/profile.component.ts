import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Importing various components used in the profile page
import { ProfileStatusComponent } from 'src/app/components/profile-status/profile-status.component';
import { ProfileBadgeComponent } from 'src/app/components/profile-badge/profile-badge.component';
import { ToastSuccessComponent } from 'src/app/components/toast-success/toast-success.component';
import { ToastErrorComponent } from 'src/app/components/toast-error/toast-error.component';
import { AvatarComponent } from 'src/app/components/avatar/avatar.component';
import { BackButtonComponent } from 'src/app/components/back-button/back-button.component';
import { AppHeaderComponent } from 'src/app/components/app-header/app-header.component';
import { ActionButtonComponent } from 'src/app/components/action-button/action-button.component';

// Importing state management components
import { Store } from '@ngxs/store';
import { User } from 'src/app/models/user.model';
import { UserActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';

@Component({
  selector: 'app-profile',
  standalone: true, // Marking this component as standalone
  imports: [
    CommonModule,
    FormsModule,
    ProfileStatusComponent,
    ProfileBadgeComponent,
    ToastSuccessComponent,
    ToastErrorComponent,
    AvatarComponent,
    BackButtonComponent,
    AppHeaderComponent,
    ActionButtonComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  
  // Boolean flags for showing success and error toasts
  showSuccessToast: boolean = false;
  showErrorToast: boolean = false;
  
  // String to hold error message for error toast
  errorMessage: string = '';
  
  // Nullable editableUser of type User model
  editableUser: User | null = null;

  constructor(private store: Store) {}

  ngOnInit(): void {
    console.log('Component initialized');
    
    // Fetching current user from Ngxs store
    this.store.select(UserState.getMyUser).subscribe((user) => {
      console.log('User fetched:', user);
      this.editableUser = { ...user }; // Copying fetched user data to editableUser
    });
    
    // Dispatching actions to fetch current user and user's friends from store
    this.store.dispatch(new UserActions.FetchMyUser());
    this.store.dispatch(new UserActions.FetchMyFriends());
  }
  
  onSaveChanges(event: Event): void {
    event.preventDefault(); // Prevent default form submission
    console.log('Save changes clicked');
  
    if (this.editableUser) {
      const updatedUser = { ...this.editableUser }; // Creating a copy of editableUser
  
      // Dispatching action to update user data in the store
      this.store.dispatch(new UserActions.UpdateMyUser(updatedUser)).subscribe(
        () => {
          console.log('User updated successfully:', updatedUser);
          this.editableUser = updatedUser; // Updating local state with updated user data
          this.showSuccessToast = true; // Displaying success toast
          this.showSToast(); // Calling method to show success toast
        },
        (error) => {
          console.error('Error updating user:', error);
          this.errorMessage = error.message; // Storing error message
          this.showErrorToast = true; // Displaying error toast
          this.showEToast(); // Calling method to show error toast
        }
      );
    }
  }

  // Method to show success toast and auto-hide after 3 seconds
  showSToast(): void {
    console.log('Success toast shown');
    this.showSuccessToast = true;
    setTimeout(() => {
      this.showSuccessToast = false;
    }, 3000); // Hide toast after 3 seconds
  }
  
  // Method to show error toast and auto-hide after 3 seconds
  showEToast(): void {
    console.error('Error toast shown');
    this.showErrorToast = true;
    setTimeout(() => {
      this.showErrorToast = false;
    }, 3000); // Hide toast after 3 seconds
  }
}
