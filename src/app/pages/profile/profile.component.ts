import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileButtonComponent } from 'src/app/components/profile-button/profile-button.component';
import { ProfileAvatarComponent } from 'src/app/components/profile-avatar/profile-avatar.component';
import { ProfileStatusComponent } from 'src/app/components/profile-status/profile-status.component';
import { ProfileBadgeComponent } from 'src/app/components/profile-badge/profile-badge.component';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { BasicButtonComponent } from 'src/app/components/basic-button/basic-button.component';
import { ToastSuccessComponent } from 'src/app/components/toast-success/toast-success.component';
import { ToastErrorComponent } from 'src/app/components/toast-error/toast-error.component';
import { Store, Select } from '@ngxs/store';
import { Observable } from 'rxjs';
import { User } from 'src/app/models/user.model';
import { UserActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';
import { AvatarComponent } from 'src/app/components/avatar/avatar.component';
import { BackButtonComponent } from 'src/app/components/back-button/back-button.component';
import { AppHeaderComponent } from 'src/app/components/app-header/app-header.component';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ProfileButtonComponent,
    ProfileAvatarComponent,
    ProfileStatusComponent,
    ProfileBadgeComponent,
    UniversalBackbuttonComponent,
    BasicButtonComponent,
    ToastSuccessComponent,
    ToastErrorComponent,
    AvatarComponent,
    BackButtonComponent,
    AppHeaderComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  @ViewChild('usernameLabel') usernameLabel!: ElementRef<HTMLLabelElement>;
  @ViewChild('emailLabel') emailLabel!: ElementRef<HTMLLabelElement>;

  showSuccessToast: boolean = false;
  showErrorToast: boolean = false;
  errorMessage: string = '';
  editableUser: User | null = null;
  changedUserName: string = '';
  changedEmail: string = '';

  constructor(private store: Store) {}

  ngOnInit(): void {
    console.log('Component initialized');
  
    this.store.select(UserState.getMyUser).subscribe((user) => {
      console.log('User fetched:', user);
      this.editableUser = { ...user }; 
      this.changedUserName = user.username; 
      this.changedEmail = user.email; 
    });
  
    this.store.dispatch(new UserActions.FetchMyUser());
    this.store.dispatch(new UserActions.FetchMyFriends());
  }
  
  onSaveChanges(event: Event): void {
    event.preventDefault(); // Prevent default form submission
    console.log('Save changes clicked');
  
    if (this.editableUser) {
      const updatedUser = { ...this.editableUser, username: this.changedUserName.trim(), email: this.changedEmail.trim() };
  
      // Update local state immediately
      this.store.dispatch(new UserActions.UpdateMyUser(updatedUser)).subscribe(
        () => {
          console.log('User updated successfully:', updatedUser);
          this.editableUser = updatedUser; // Update local state
          this.showSuccessToast = true;
          this.showSToast();
        },
        (error) => {
          console.error('Error updating user:', error);
          this.errorMessage = error.message;
          this.showErrorToast = true;
          this.showEToast();
        }
      );
    }
  }
  
  onEditableUserChange(labelType: 'username' | 'email'): void {
    if (labelType === 'username') {
      const newValue = this.usernameLabel.nativeElement.innerText.trim();
      console.log('Username changed:', newValue);
      if (newValue === "") {
        this.usernameLabel.nativeElement.innerText = "Enter your username"; // Placeholder text
      }
      this.changedUserName = newValue; // Update changedUserName with the trimmed value
    } else if (labelType === 'email') {
      const newValue = this.emailLabel.nativeElement.innerText.trim();
      console.log('Email changed:', newValue);
      if (newValue === "") {
        this.emailLabel.nativeElement.innerText = "Enter your email"; // Placeholder text
      }
      this.changedEmail = newValue; // Update changedEmail with the trimmed value
    }
  }
  showSToast(): void {
    console.log('Success toast shown');
    this.showSuccessToast = true;
    setTimeout(() => {
      this.showSuccessToast = false;
    }, 3000); // Hide toast after 3 seconds
  }
  
  showEToast(): void {
    console.error('Error toast shown');
    this.showErrorToast = true;
    setTimeout(() => {
      this.showErrorToast = false;
    }, 3000); // Hide toast after 3 seconds
  }
}  
