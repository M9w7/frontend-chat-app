import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Message } from 'src/app/models/message.model';
import { SocketService } from 'src/app/services/socket.service';
import { Chat } from 'src/app/models/chat.model';
import { Store } from '@ngxs/store';
import { MessageEventActions } from 'src/app/states/socket/socket.actions';


@Component({
  selector: 'app-test-by-tim',
  standalone: true,
  templateUrl: './test-by-tim.component.html',
  styleUrls: ['./test-by-tim.component.css']
})
export class TestByTimComponent implements OnInit, OnDestroy {
  private subscriptions = new Subscription();
  recipientId = 'auth0|661be1a82875554618de88bd';
  message = '<script>Hallo, das ist ein Test!</script>';
  //chatId = '60f3b3b3b3b3b3b3b3b3b3b3';
  chatId = '';

  constructor(private socketService: SocketService, private store: Store) { }

  ngOnInit() {
    this.initiateChat();
    //this.listenForChats();
    this.listenForChatDeletion();
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }

  initiateChat() {

    let newMessage: Message = {
      messageId: this.socketService.getMessageId(this.socketService.getSenderId(), this.recipientId),
      chatId: this.chatId,
      senderId: this.socketService.getSenderId(),
      receiverId: this.recipientId,
      timestamp: this.socketService.getTimestamp(),
      type: 'text',
      textMessage: this.message,
      imageUrls: [],
      sendingState: 'sent'
    };

    // // Senden
    // const sendSub = this.socketService.sendPrivateTextMessage(newMessage, (response) => {
    //   console.log("Sendestatus der Nachricht:", response);
    //   console.log("Gesendete Nachricht Objekt:", response.sendingMessage,);
    //   this.store.dispatch(new MessageEventActions.Sending(response.sendingMessage));
    // });


    // // Empfangen
    // const receiveSub = this.socketService.receivePrivateTextMessage().subscribe({
    //   next: (data) => {
    //     console.log("Empfangene Nachricht:", data.RECEIVED_MESSAGE.textMessage)
    //     console.log("Empfangener Chat:", data.chatObject);
    //     this.store.dispatch(new MessageEventActions.Receive(data.RECEIVED_MESSAGE));
    //   },
    //   error: (error) => {
    //     console.error("Fehler beim Empfang der Nachricht:", error);
    //   }
    // });

    // this.subscriptions.add(sendSub);
    // this.subscriptions.add(receiveSub);
  }

  // neuen chat starten
  /*startChat() {
    const chatSub = this.socketService.startNewChat(this.recipientId).subscribe({
      next: (response) => {
        // Hier die Aktionen, die passieren sollen, wenn der Chat gestartet wurde
        console.log("Chat gestartet:", response.senderId);
      },
      error: (error) => {
        console.error("Chat konnte nicht gestartet werden", error);
      }
    });

    this.subscriptions.add(chatSub);
  }*/


  // empfangen eines neuen chats
  /*listenForChats() {
    const chatStartedSub = this.socketService.onChatStarted().subscribe({
      next: (data) => {
        console.log("Neuer Chat gestartet von:", data.senderId, "mit Chat-ID:", data.chatId);
      },
      error: (error) => {
        console.error("Fehler beim Empfang der Chat-Startbenachrichtigung:", error);
      }
    });

    this.subscriptions.add(chatStartedSub);
  }*/

  // löschen eines neuen chats
  deleteChat() {
    let chat: Chat = {
      chatId: this.chatId,
      participantIds: [this.socketService.getSenderId(), this.recipientId],
      lastMessage: null,
      event: "update",
    };


    this.socketService.deleteChat(chat).subscribe({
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
        console.log("Chat deleted:", data);
      },
      error: (error) => {
        console.error("Error receiving chat deleted notification:", error);
      }
    });

    this.subscriptions.add(chatDeletedSub);
  }
}
