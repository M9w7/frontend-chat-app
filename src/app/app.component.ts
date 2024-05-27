import { Component, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';
import { ChatService } from './services/chat.service';

import { Chat, Chats } from './models/chat.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { LoadMessagesFromDatabase, MessageStream } from './states/message/message.actions';
import { Store } from '@ngxs/store';
import { UserActions } from './states/user/user.actions';
import { Chats as ChatActions } from './states/chat/chat.actions';
import { set } from 'lodash';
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
  chats: Observable<Chats> | null = null; // Update the type of 'chats' to 'Observable<Chats>'
  url: string = 'src/app/data/demo/messages.json'
  privateData: string = '';
  
  constructor(private store: Store, public auth: AuthService, private chatService: ChatService,  @Inject(DOCUMENT) public document: Document, private http: HttpClient) { // ChatService injizieren
  }


/*   async getChats(): Promise<void> {
    try {
      this.chats = await this.chatService.getChats(); // Chats abrufen und im Zustand speichern
      console.log('Chats:', this.chats);
    } catch (error) {
      console.error('Fehler beim Abrufen der Chats:', error);
    }
  }
 */
  ngOnInit(): void {
    initFlowbite();

    this.store.dispatch(new SocketActions.Connect)
    this.store.dispatch(new UserActions.FetchMyUser)

    this.store.select(state => state.user.myUser).subscribe((user: User) => {
      if (user.userId) {
        this.store.dispatch(new UserActions.FetchMyFriends)
        this.store.dispatch(new ChatActions.FetchAll());
      }
    });



  //   setTimeout(() => {
  //   this.store.dispatch(new ChatActions.Add({
  //     chatId: "100",
  //     participantIds: ["google-oauth2|109664516804652208168", "user_4"],
  //     lastMessage: {
  //       chatId: "1",
  //       receiverId: "1",
  //       messageId: "1",
  //       senderId: "2",
  //       textMessage: "Test für neuen Chat 🎉",
  //       timestamp: new Date(Date.now()),
  //       type: "text",
  //       imageUrls: [],
  //       sendingState: "sent",
  //     },
  //     event: "update",
  //   })
  //   )
  // }, 5000)

  // setTimeout(() => {  
  // this.store.dispatch(new ChatActions.Delete("100"))
  // }, 7000)
}
  
  ngAfterViewInit() {
    // initFlowbite();
  }


  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }


}
