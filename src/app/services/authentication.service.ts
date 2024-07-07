import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import { DOCUMENT } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';
import { Inject } from '@angular/core';
import { NGXLogger } from 'ngx-logger';
//import { environment } from '../logger.config';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  privateData: string = '';

  // Injecting dependencies: AuthService, Document, and HttpClient
  constructor(public auth: AuthService,  @Inject(DOCUMENT) public document: Document, private http: HttpClient, private logger: NGXLogger) { // ChatService injizieren
    this.logger.info('userInformation:', auth);
  }

   // Angular lifecycle hook that is called after the constructor
  ngOnInit(): void {
    this.startAuthFlow();
  }

  // Method to start the authentication flow
  startAuthFlow(): void {
    this.auth.isAuthenticated$.subscribe(isAuthenticated => {
      if (isAuthenticated) {
        this.auth.user$.subscribe(user => {
          if (user) {
            const userId = user.sub ?? '';
            const userEmail = user.email ?? '';
            this.logger.info('User ID:', userId);
            this.logger.info('User Email:', userEmail);
            this.sendUserIdToBackend(userId, userEmail);
            this.logger.info('User ID sent to backend');
          }
        });
      }
    });
  }

  // Method to send user ID and email to the backend
  sendUserIdToBackend(userId: string, userEmail: string): void {
    const payload = { userId: userId, userEmail: userEmail };
    this.http.post(environment.backendUrl + '/api/user-database-insert', payload).subscribe({
      next: (response) => {environment
        this.privateData = 'Data sent to backend';
        this.logger.info("response: ", response)
      },
      error: (error) => this.logger.error('Error sending user ID to backend', error)
    });
  }
}
