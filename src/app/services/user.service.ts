import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Friend, User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:3000/api';

  constructor(private httpClient: HttpClient) { }


  demoEndpointMyUser(): User {
    const myUser: User = {
      userId: "google-oauth2|109664516804652208168",
      userName: "Eric Bernet",
      avatar: "",
      status: "Doing Frontend Stuff",
      favorites: ["user_1", "user_2", "user_3"]
    }
    return myUser;
  }

  demoEndpointMyFriends(): Friend[] {
    const myFriends: Friend[] = [
      {
        userId: "user_1",
        userName: "Tim Burkei",
        avatar: "",
        status: "Meister der Sockets",
        // chatId: "chat_1"
      },
      {
        userId: "user_2",
        userName: "Moritz_Renner",
        avatar: "",
        status: "TailwindCSS Fanboy",
        // chatId: "chat_2"
      },
      {
        userId: "user_3",
        userName: "Jhonny",
        avatar: "",
        status: "Hat den dicksten Barsch",
        // chatId: "chat_3"
      },
      {
        userId: "user_4",
        userName: "Niklas",
        avatar: "",
        status: "Hat MongoDB im Blut",
        // chatId: "chat_4"
      },
      {
        userId: "user_5",
        userName: "Michi",
        avatar: "",
        status: "Hat REST erfunden",
        // chatId: "chat_5"
      },
      {
        userId: "user_6",
        userName: "Anna",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_7",
        userName: "Felix",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_8",
        userName: "Hans",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_9",
        userName: "Lisa",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_10",
        userName: "Michael",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_11",
        userName: "Pia",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_12",
        userName: "Tamara",
        avatar: "",
        status: "Demo User",
        // chatId: "chat_5"
      },
      {
        userId: "user_13",
        userName: "Zabrina",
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

}