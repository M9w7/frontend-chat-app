import { Injectable } from '@angular/core';
import io, { Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket = null!;
  private userId: string = "";  // Initial leer, wird gesetzt, sobald verfügbar

  constructor(private authService: AuthService) {
    this.authService.user$.subscribe(user => {
      if (user && user.sub) {
        this.userId = user.sub;  // Auth0 User ID setzen
        this.connect();          // Verbinden, sobald die User ID verfügbar ist
      }
    });
  }

  private connect(): void {
    if (!this.socket || this.socket.disconnected) {
      this.socket = io('http://localhost:3000', {
        query: { userId: this.userId },
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
      });

      this.handleEvents();
    }
  }

  private handleEvents(): void {
    this.socket.emit('register', this.userId);
    console.log(`Registered user ID ${this.userId} with socket`);



    this.socket.on('disconnect', (reason: string) => {
      console.log(`Socket has been disconnected. Reason: ${reason}`);
    });

    this.socket.on('reconnect', () => {
      console.log('Socket has reconnected.');
    });
  }

  public isConnected(): boolean {
    return this.socket && this.socket.connected;
  }

  public sendPrivateMessage(recipientId: string, message: string): void {
    this.connect();
    this.socket.emit('private message', { senderId: this.userId, recipientId, message });
    console.log("Socket service: id=", recipientId, "message=", message);
  }

  public onPrivateMessageResponse(): Observable<{ recipientId: string, message: string }> {
    return new Observable(observer => {
      this.socket.on('privateMessageResponse', (data: { recipientId: string, message: string }) => {
        console.log("Response from server received:", data.recipientId, data.message);
        observer.next(data);
      });

      return () => this.socket.off('privateMessageResponse');
    });
  }
}
