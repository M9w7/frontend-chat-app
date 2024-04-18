import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import { DOCUMENT } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';
import { Inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  privateData: string = '';

  constructor(public auth: AuthService,  @Inject(DOCUMENT) public document: Document, private http: HttpClient) { // ChatService injizieren
    console.log('userInformation:', auth);
  }

  ngOnInit(): void {
    this.startAuthFlow();
  }

  startAuthFlow(): void {
    this.auth.isAuthenticated$.subscribe(isAuthenticated => {
      if (isAuthenticated) {
        this.auth.user$.subscribe(user => {
          if (user) {
            const userId = user.sub ?? '';
            const userEmail = user.email ?? '';
            console.log("Spezieller Test 3")
            this.sendUserIdToBackend(userId, userEmail);
            console.log("Ausgeführt")
          }
        });
      }
    });
  }

  sendUserIdToBackend(userId: string, userEmail: string): void {
    const payload = { userId: userId, userEmail: userEmail };
    this.http.post(environment.backendUrl + '/api/user-database-insert', payload).subscribe({
      next: (response) => {
        this.privateData = 'Data sent to backend';
        console.log("response: ", response)
      },
      error: (error) => console.error('Error sending user ID to backend', error)
    });
  }
}
