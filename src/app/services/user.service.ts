import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Friend, User } from '../models/user.model';
import { AuthService } from '@auth0/auth0-angular';
import { map, take } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private authService: AuthService, private httpClient: HttpClient) { }


  demoEndpointMyUser(): User {
    const myUser: User = {
      userId: "google-oauth2|109664516804652208168",
      username: "Eric Bernet",
      avatar: "",
      status: "Doing Frontend Stuff",
      favorites: ["user_1", "user_2", "user_3"],
      email: "test@gmail.com",
      friends: ["tim","nochmalTim"] 
    }
    return myUser;
  }

  demoEndpointMyFriends(): Friend[] {
    const myFriends: Friend[] = [
      {
        userId: "google-oauth2|109787891383526562316",
        username: "Google Eric",
        avatar: "",
        status: "Google Account",
        // chatId: "chat_0"
      },
      {
        userId: "auth0|661be1a82875554618de88bd",
        username: "Auth0 Eric",
        avatar: "",
        status: "Auth0 Account",
        // chatId: "chat_0"
      },
      {
        userId: "user_1",
        username: "Tim Burkei",
        avatar: "",
        status: "Meister der Sockets",
        // chatId: "chat_1"
      },
      {
        userId: "user_2",
        username: "Moritz_Renner",
        avatar: "",
        status: "TailwindCSS Fanboy",
        // chatId: "chat_2"
      },
      {
        userId: "user_3",
        username: "Jhonny",
        avatar: "",
        status: "Hat den dicksten Barsch",
        // chatId: "chat_3"
      },
      {
        userId: "user_4",
        username: "Niklas",
        avatar: "",
        status: "Hat MongoDB im Blut",
        // chatId: "chat_4"
      },
      {
        userId: "user_5",
        username: "Michi",
        avatar: "",
        status: "Hat REST erfunden",
        // chatId: "chat_5"
      },
      {
        userId: "user_6",
        username: "Anna",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_7",
        username: "Felix",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_8",
        username: "Hans",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_9",
        username: "Lisa",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_10",
        username: "Michael",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_11",
        username: "Pia",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_12",
        username: "Tamara",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_13",
        username: "Zabrina",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
    ]
    return myFriends;
  }
    


fetchMyUser(userId: string): Observable<User> {
  return this.httpClient.get<User>(`${this.apiUrl}/users/${userId}`);
}

fetchMyFriends(userId: string): Observable<Friend[]> {
  return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`);
}


fetchSearchResults(userId: string, searchString?: string): Observable<Friend[]> {
  let params = new HttpParams();
  if (searchString) {
    params = params.append('searchString', searchString);
  }

  return this.httpClient.get<Friend[]>(`${this.apiUrl}/users/${userId}/friends`, { params });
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
 