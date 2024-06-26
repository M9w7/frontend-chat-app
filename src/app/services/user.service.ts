import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Friend, User } from '../models/user.model';
import { AuthService } from '@auth0/auth0-angular';
import { catchError, map, take } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private authService: AuthService, private httpClient: HttpClient) { }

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

// fetchUserById(userId: string, friendId: string) {

  // return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friend/${friendId}`, { observe: 'response' });
// }

fetchSearchResults(userId: string, searchString?: string) {
  let params = new HttpParams();
  if (searchString) {
    params = params.append('searchString', searchString);
  }

  return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`, { params , observe: 'response' })
}



 /*  updateUser(userId: string, updates: Partial<User>): Observable<any> {
    const url = `${this.apiUrl}/${userId}`;
    console.log("tried to update" + updates)
    return this.httpClient.put<any>(url, updates);
  } */

   updateMyUser(userId: string, updates: Partial<User>): Observable<User> {
     console.log("did call")
    const url = `${this.apiUrl}/users`;
    const body = { userId, ...updates };  // Including userId in the request body
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.httpClient.patch<User>(url, body, { headers, withCredentials: true });
  }

    
}


 

/* 

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private httpClient: HttpClient) { }

  fetchMyUser(): Observable<User> {
    return this.httpClient.get<User>(`${this.apiUrl}/users/me`);
  }

  fetchMyFriends(): Observable<Friend[]> {
    return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/me/friends`);
  }
}
  getMyFriends(): Observable<Friend[]> {
    return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/me/friends`);
  }

  updateMyUser(updates: Partial<User>): Observable<User> {
    return this.httpClient.patch<User>(`${this.apiUrl}/users/me`, updates);
  }

  getUserById(userId: string): Observable<User> {
    return this.httpClient.get<User>(`${this.apiUrl}/users/${userId}`);
  }

  getFriendsByUserId(userId: string): Observable<Friend[]> {
    return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`);
  }
  searchFriends(query: string): Observable<Friend[]> {
    return this.httpClient.get<Friend[]>(`${this.apiUrl}/search?query=${query}`);
  }*/
 