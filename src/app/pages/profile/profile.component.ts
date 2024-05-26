import { Component } from '@angular/core';
import { ProfileButtonComponent as ProfileButtonComponent } from 'src/app/components/profile-button/profile-button.component';
import{ProfileAvatarComponent as ProfileAvatarComponent} from 'src/app/components/profile-avatar/profile-avatar.component';
import {ProfileStatusComponent as ProfileStatusComponent} from 'src/app/components/profile-status/profile-status.component'
import { ProfileBadgeComponent } from 'src/app/components/profile-badge/profile-badge.component';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { BasicButtonComponent } from 'src/app/components/basic-button/basic-button.component';
import { ToastSuccessComponent } from 'src/app/components/toast-success/toast-success.component';
import { ToastErrorComponent } from 'src/app/components/toast-error/toast-error.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ProfileButtonComponent, ProfileAvatarComponent,ProfileStatusComponent,ProfileBadgeComponent,UniversalBackbuttonComponent,BasicButtonComponent,ToastSuccessComponent,ToastErrorComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

}

