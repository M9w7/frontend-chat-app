import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { SocketService } from 'src/app/services/socket.service';

@Component({
  selector: 'app-test-by-tim',
  standalone: true,
  templateUrl: './test-by-tim.component.html',
  styleUrls: ['./test-by-tim.component.css']
})
export class TestByTimComponent implements OnInit, OnDestroy {
  private subscriptions = new Subscription();
  recipientId = 'auth0|662e19aa97fed4a3f923527f';
  message = 'Hallo, das ist ein Test!';
  chatId = '60f3b3b3b3b3b3b3b3b3b3b3';

  constructor(private socketService: SocketService) { }

  ngOnInit() {
    this.initiateChat();
    this.listenForChats();
    this.listenForChatDeletion();
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }

  initiateChat() {
    // Senden
    const sendSub = this.socketService.sendPrivateTextMessage(this.recipientId, this.message, this.chatId, (response) => {
      console.log("Sendestatus der Nachricht:", response);
    });

    // Empfangen
    const receiveSub = this.socketService.receivePrivateTextMessage().subscribe({
      next: (data) => {
        console.log("Empfangene Nachricht:", data.message);
      },
      error: (error) => {
        console.error("Fehler beim Empfang der Nachricht:", error);
      }
    });

    this.subscriptions.add(sendSub);
    this.subscriptions.add(receiveSub);
  }

  // neuen chat starten
  startChat() {
    const chatSub = this.socketService.startNewChat(this.recipientId).subscribe({
      next: (response) => {
        console.log("Chat gestartet:", response.senderId);
      },
      error: (error) => {
        console.error("Chat konnte nicht gestartet werden", error);
      }
    });

    this.subscriptions.add(chatSub);
  }


  // empfangen eines neuen chats
  listenForChats() {
    const chatStartedSub = this.socketService.onChatStarted().subscribe({
      next: (data) => {
        console.log("Neuer Chat gestartet von:", data.senderId, "mit Chat-ID:", data.chatId);
        // @Eric hier wird auf ein neuen chat gehört
      },
      error: (error) => {
        console.error("Fehler beim Empfang der Chat-Startbenachrichtigung:", error);
      }
    });

    this.subscriptions.add(chatStartedSub);
  }

  // löschen eines neuen chats
  deleteChat() {
    this.socketService.deleteChat(this.chatId).subscribe({
      next: (response) => {
        console.log("Chat deletion response:", response);
      },
      error: (error) => {
        console.error("Chat deletion failed:", error);
      }
    });
  }

  // hört darauf ein chat gelöscht werden soll
  listenForChatDeletion() {
    const chatDeletedSub = this.socketService.onChatDeleted().subscribe({
      next: (data) => {
        console.log("Chat deleted:", data.chatId);
      },
      error: (error) => {
        console.error("Error receiving chat deleted notification:", error);
      }
    });

    this.subscriptions.add(chatDeletedSub);
  }
}
