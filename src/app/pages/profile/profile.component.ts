import { Component } from '@angular/core';
import { ProfileButtonComponent as ProfileButtonComponent } from 'src/app/components/profile-button/profile-button.component';
import{ProfileAvatarComponent as ProfileAvatarComponent} from 'src/app/components/profile-avatar/profile-avatar.component';
import {ProfileStatusComponent as ProfileStatusComponent} from 'src/app/components/profile-status/profile-status.component'
import { ProfileBadgeComponent } from 'src/app/components/profile-badge/profile-badge.component';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { BasicButtonComponent } from 'src/app/components/basic-button/basic-button.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ProfileButtonComponent, ProfileAvatarComponent,ProfileStatusComponent,ProfileBadgeComponent,UniversalBackbuttonComponent,BasicButtonComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

}

