import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthButtonComponent } from './components/auth-button/auth-button.component';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';
import { ChatService } from './services/chat.service';
import { Chats } from './models/chat.model';
import { Observable } from 'rxjs';
import { MessageTextComponent } from './components/message-text/message-text.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AuthButtonComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  chats: Observable<Chats> | null = null; // Update the type of 'chats' to 'Observable<Chats>'
  url: string = 'src/app/data/demo/messages.json'
  
  constructor(public auth: AuthService, private chatService: ChatService) { // ChatService injizieren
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
  }
  
  ngAfterViewInit() {
    // initFlowbite();
  }


  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

}
