import { Component, OnInit } from '@angular/core';
import { SocketService } from 'src/app/services/socket.service';

@Component({
  selector: 'app-test-by-tim',
  standalone: true,
  imports: [],
  templateUrl: './test-by-tim.component.html',
  styleUrl: './test-by-tim.component.css'
})
export class TestByTimComponent implements OnInit {
  constructor(private socketService: SocketService) { }

  ngOnInit() {
    this.initiateChat();
  }

  initiateChat() {
    const recipientId = 'google-oauth2|101714339184576885977';
    const message = 'Hallo, das ist ein Test!';

    // Senden 
    this.socketService.sendPrivateTextMessage(recipientId, message, (response) => {
      console.log("Sendestatus der Nachricht:", response);
    });

    // Empfangen
    this.socketService.receivePrivateTextMessage().subscribe({
      next: (data) => {
        console.log("Empfangene Nachricht:", data.message);
      },
      error: (error) => {
        console.error("Fehler beim Empfang der Nachricht:", error);
      }
    });
  }
}
