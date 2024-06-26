import { Component, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';
import { ChatService } from './services/chat.service';

import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { Store } from '@ngxs/store';
import { UserActions } from './states/user/user.actions';
import { Chats as ChatActions } from './states/chat/chat.actions';
import { User } from './models/user.model';
import { SocketActions } from './states/socket/socket.actions';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  
  constructor(private store: Store, public auth: AuthService,  @Inject(DOCUMENT) public document: Document, private http: HttpClient) { // ChatService injizieren
  }

  ngOnInit(): void {
    initFlowbite();

    this.store.dispatch(new SocketActions.Connect)
    this.store.dispatch(new UserActions.FetchMyUser());
    this.store.dispatch(new UserActions.FetchMyFriends());

    // this.store.select(state => state.user.myUser).subscribe((user: User) => {
    //   if (user.userId) {
    //     // this.store.dispatch(new UserActions.FetchMyFriends)
    //     this.store.dispatch(new ChatActions.Get());
    //   }
    // });
}
  
  ngAfterViewInit() {
    // initFlowbite();
  }


  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }


}
