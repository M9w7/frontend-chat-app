import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FriendProfileService {
  private friendProfileUrl = 'http://localhost:3000/api/users'; 

  constructor(private http: HttpClient) {}

  getFriendProfile(userId: string): Observable<any> {
    const url = `${this.friendProfileUrl}/${userId}`;
    return this.http.get<any>(url);
  }
}
