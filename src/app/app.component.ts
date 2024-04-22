import { Component, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';
import { ChatService } from './services/chat.service';
import { AuthenticationService } from './services/authentication.service';
import { Chats } from './models/chat.model';
import { Observable } from 'rxjs';
import { MessageTextComponent } from './components/message-text/message-text.component';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { LoadMessagesFromDatabase, MessageStream } from './states/message/message.actions';
import { Store } from '@ngxs/store';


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
  
  constructor(private store: Store, public auth: AuthService, private authenticationService: AuthenticationService, private chatService: ChatService,  @Inject(DOCUMENT) public document: Document, private http: HttpClient) { // ChatService injizieren
    console.log('userInformation:', auth);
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
    this.authenticationService.startAuthFlow();
    this.store.dispatch(new LoadMessagesFromDatabase(1))
    // setTimeout(() => {
    //   this.store.dispatch(new MessageStream)
    // }, 5000);

    this.store.dispatch(new MessageStream)
  }
  
  ngAfterViewInit() {
    // initFlowbite();
  }


  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }


}
