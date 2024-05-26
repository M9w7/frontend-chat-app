import { Component } from '@angular/core';
import { ProfileButtonComponent as ProfileButtonComponent } from 'src/app/components/profile-button/profile-button.component';
import{ProfileAvatarComponent as ProfileAvatarComponent} from 'src/app/components/profile-avatar/profile-avatar.component';
import {ProfileStatusComponent as ProfileStatusComponent} from 'src/app/components/profile-status/profile-status.component'
import { ProfileBadgeComponent } from 'src/app/components/profile-badge/profile-badge.component';
import { UniversalBackbuttonComponent } from 'src/app/components/universal-backbutton/universal-backbutton.component';
import { BasicButtonComponent } from 'src/app/components/basic-button/basic-button.component';
import { ToastSuccessComponent } from 'src/app/components/toast-success/toast-success.component';
import { ToastErrorComponent } from 'src/app/components/toast-error/toast-error.component';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ProfileButtonComponent, ProfileAvatarComponent,ProfileStatusComponent,ProfileBadgeComponent,UniversalBackbuttonComponent,BasicButtonComponent,ToastSuccessComponent,ToastErrorComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  showSuccessToast: boolean = false;

  showToast(): void {
    this.showSuccessToast = true; 
  }

 /*  updateProfile(): void {
    // Stellen Sie sicher, dass Sie die richtige URL für Ihre Aktualisierungsanfrage haben
    const updateUrl = 'http://example.com/api/updateProfile';
    
    // Nehmen Sie an, dass profileData die zu aktualisierenden Daten enthält
    const profileData = {  };

    // Senden Sie die Aktualisierungsanfrage an den Server
    this.http.put(updateUrl, profileData).subscribe(
      (response) => {
        // Bei Erfolg können Sie eine Erfolgsmeldung anzeigen oder andere Aktionen ausführen
        console.log('Profile successfully updated:', response);
        // Hier könnten Sie den Erfolgstoast anzeigen
      },
      (error) => {
        // Bei einem Fehler können Sie eine Fehlermeldung anzeigen oder andere Aktionen ausführen
        console.error('Error updating profile:', error);
        // Hier könnten Sie den Fehlerstoast anzeigen
      }
    );
  } */
}


