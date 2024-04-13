import { Component, Inject, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { DOCUMENT } from '@angular/common';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-auth-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="auth.isAuthenticated$ | async; else loggedOut">
      <button (click)="logout()">
        Log out
      </button>
      <p>Authenticated</p>
    </ng-container>

    <ng-template #loggedOut>
      <button (click)="login()">Log in</button>
      <p>Not authenticated</p>
    </ng-template>
  `,
  styles: []
})
export class AuthButtonComponent implements OnInit {
  private backendUrl: string = 'http://localhost:3000/api/user-database-insert';
  publicData: string = '';
  privateData: string = '';

  constructor(
    @Inject(DOCUMENT) public document: Document, 
    public auth: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit() {
this.fetchPublicInfo();

    this.auth.isAuthenticated$.subscribe(isAuthenticated => {
      if (isAuthenticated) {
        this.auth.user$.subscribe(user => {
          if (user) {
            const userId = user.sub ?? '';
            const userEmail = user.email ?? '';
            console.log('User ID is', userId, 'email is', user.email);
            this.sendUserIdToBackend(userId, userEmail);
            this.fetchPublicInfo();
          }
        });
      }
    });
  }

  fetchPublicInfo(): void {
    const publicInfoUrl = 'http://localhost:3000/public-info';
    this.http.get<any>(publicInfoUrl).subscribe({
      next: (data) => {
        this.publicData = data.message;
        console.log('Public info fetched successfully:', data);
        // Sie können auch eine Benachrichtigung oder ein Alert hinzufügen, wenn gewünscht
        alert('Public info fetched successfully: ' + data.message);
      },
      error: (error) => {
        console.error('Error fetching public info', error);
        alert('Failed to fetch public info');
      }
    });
  }
  

  sendUserIdToBackend(userId: string, userEmail: string): void {
    const payload = { userId: userId, userEmail: userEmail };
    this.http.post(this.backendUrl, payload).subscribe({
      next: (response) => {
        console.log('User ID sent to backend', response);
        this.privateData = 'Data sent to backend';
      },
      error: (error) => console.error('Error sending user ID to backend', error)
    });
  }


  login() {
    this.auth.loginWithRedirect();
  }

  logout() {
    this.auth.logout({ 
      logoutParams: {
        returnTo: this.document.location.origin 
      }
    });
  }
}
