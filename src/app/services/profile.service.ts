import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { NGXLogger } from 'ngx-logger';
import { environment } from '../logger.config';

@Injectable({
	providedIn: "root",
})
export class FriendProfileService {
	private friendProfileUrl = "http://localhost:3000/api/users";

  constructor(private http: HttpClient, private logger: NGXLogger) {
    this.logger.updateConfig(environment.logger);
  }

  //fetches a friend profile
  getFriendProfile(userId: string): Observable<any> {
    const url = `${this.friendProfileUrl}/${userId}`;
    this.logger.debug('Fetching friend profile', { userId, url });

    return this.http.get<any>(url).pipe(
      catchError((error) => {
        this.logger.error('Error fetching friend profile', { userId, error });
        throw error;
      })
    );
  }
}
