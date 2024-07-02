import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Friend, User } from '../models/user.model';
import { AuthService } from '@auth0/auth0-angular';
import { catchError, map, take } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { NGXLogger } from 'ngx-logger';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private authService: AuthService, private httpClient: HttpClient,  private logger: NGXLogger) { }

fetchMyUser(userId: string): Observable<User> {
  return this.httpClient.get<User>(`${this.apiUrl}/users/${userId}`);
}

fetchMyFriends(userId: string): Observable<Friend[]> {
  return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`);
}

async fetchUserById(userId: string, friendId: string): Promise<Friend> {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const requestOptions: RequestInit = {
    method: "GET",
    headers: myHeaders,
  };

  const response = await fetch(`${this.apiUrl}/users/${userId}/friend/${friendId}`, requestOptions);
  if (!response.ok) {
    throw new Error('Failed to fetch friend');
  }
  return await response.json();
}


fetchSearchResults(userId: string, searchString?: string) {
  let params = new HttpParams();
  if (searchString) {
    params = params.append('searchString', searchString);
  }

  return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`, { params , observe: 'response' })
}





   updateMyUser(userId: string, updates: Partial<User>): Observable<User> {
     console.log("did call")
    const url = `${this.apiUrl}/users`;
    const body = { userId, ...updates };  
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.httpClient.patch<User>(url, body, { headers, withCredentials: true });
  }

    
}


 
