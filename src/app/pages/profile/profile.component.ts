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
import { User, Friend } from 'src/app/models/user.model';
import { UserActions } from 'src/app/states/user/user.actions';
import { UserState } from 'src/app/states/user/user.state';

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
    ToastErrorComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  @ViewChild('usernameLabel') usernameLabel!: ElementRef<HTMLLabelElement>;

  showSuccessToast: boolean = false;
  showErrorToast: boolean = false;
  errorMessage: string = '';
  editableUser: User | null = null;
  changedUserName: string = '';

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.select(UserState.getMyUser).subscribe((user) => {
      this.editableUser = { ...user }; // Create a mutable copy
    });

    this.store.dispatch(new UserActions.FetchMyUser());
    this.store.dispatch(new UserActions.FetchMyFriends());
  }

  onSaveChanges(event: Event): void {
    event.preventDefault(); // Prevent default form submission
    if (this.editableUser) {
      this.editableUser.username = this.changedUserName.trim();
      console.log(this.editableUser);

      // Update local state immediately
      this.store.dispatch(new UserActions.UpdateMyUser({ ...this.editableUser })).subscribe(
        () => {
          this.showSuccessToast = true;
          this.showSToast();
        },
        (error) => {
          this.errorMessage = error.message;
          this.showErrorToast = true;
          this.showEToast();
        }
      );
    }
  }

  onEditableUserChange(): void {
    const newValue = this.usernameLabel.nativeElement.innerText.trim();
    if (newValue === "") {
      this.usernameLabel.nativeElement.innerText = "Enter your username"; // Placeholder text
    }
    this.changedUserName = newValue; // Update changedUserName with the trimmed value
  }
  

  showSToast(): void {
    this.showSuccessToast = true;
    setTimeout(() => {
      this.showSuccessToast = false;
    }, 3000); // Hide toast after 3 seconds
  }

  showEToast(): void {
    this.showErrorToast = true;
    setTimeout(() => {
      this.showErrorToast = false;
    }, 3000); // Hide toast after 3 seconds
  }
}
