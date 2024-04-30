import { Injectable } from '@angular/core';
import io, { Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket = null!;
  private userId: string = "";
  private eMail: string = "";
  private connecting: boolean = false;

  constructor(private authService: AuthService) {
    this.authService.user$.subscribe(user => {
      if (user && user.sub && user.email) {
        this.userId = user.sub;
        this.eMail = user.email;
        this.connect();
      }
    });
  }

  private connect(): void {
    if (this.socket && !this.socket.disconnected) return;
    if (this.connecting) return;

    this.connecting = true;
    this.authService.idTokenClaims$.subscribe(token => {
      if (!token) {
        this.connecting = false;
        return;
      }

      this.socket = io('http://localhost:3000', {
        transports: ['websocket'],
        query: { token: token?.__raw },
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
      });
      this.socket.on('connect', () => {
        this.connecting = false;
      });
      this.handleEvents();
    });
  }

  private handleEvents(): void {
    this.socket.emit('register', { userId: this.userId, eMail: this.eMail }, function (response: any) {
      if (response.status === 201) {
        console.log(response.message);
      } else {
        console.error(response.message);
      }
    });

    this.socket.on('disconnect', (reason: string) => {
      console.log(`Socket has been disconnected. Reason: ${reason}`);
    });

  }

  public sendPrivateTextMessage(recipientId: string, message: string, chatId: string, callback: (response: any) => void): void {
    if (!this.isValidRecipientId(recipientId) || !this.isValidMessage(message)) {
      callback({ error: 'Invalid input' });
      return;
    }

    this.connect();
    const date: String = this.getCurrentDate();
    const time: String = this.getCurrentTime();
    const type: String = "text";
    this.socket.emit('private text message', { senderId: this.userId, recipientId, message, date, time, type, chatId }, (response: any) => {
      callback(response);
    });
  }

  public receivePrivateTextMessage(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('private text message receive', (data: any) => {
        observer.next(data);
      });

      return () => {
        this.socket.off('private text message receive');
      };
    });
  }

  public startNewChat(recipientId: string): Observable<any> {
    return new Observable(observer => {
      this.socket.emit('startChat', { senderId: this.userId, recipientId }, (response: any) => {
        if (response.status === 201) {
          observer.next(response);
        } else {
          observer.error(response);
        }
      });

      return () => {
        this.socket.off('startChat');
      };
    });
  }

  public onChatStarted(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('chatStarted', (data: any) => {
        observer.next(data);
      });

      return () => {
        this.socket.off('chatStarted');
      };
    });
  }

  public deleteChat(chatId: string): Observable<any> {
    return new Observable(observer => {
      this.socket.emit('deleteChat', { chatId }, (response: any) => {
        if (response.status === 201) {
          observer.next(response);
        } else {
          observer.error(response);
        }
      });

      return () => {
        this.socket.off('deleteChat');
      };
    });
  }

  public onChatDeleted(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('chatDeleted', (data: any) => {
        observer.next(data);
      });

      return () => {
        this.socket.off('chatDeleted');
      };
    });
  }


  getCurrentDate(): string {
    const currentDate = new Date();
    return `${this.padZero(currentDate.getDate())}.${this.padZero(currentDate.getMonth() + 1)}.${currentDate.getFullYear()}`;
  }

  getCurrentTime(): string {
    const currentTime = new Date();
    return `${this.padZero(currentTime.getHours())}:${this.padZero(currentTime.getMinutes())}:${this.padZero(currentTime.getSeconds())}`;
  }

  private padZero(value: number): string {
    return value < 10 ? `0${value}` : value.toString();
  }

  private isValidRecipientId(id: string): boolean {
    const parts = id.split('|');
    if (parts.length !== 2) {
      return false;
    }

    const provider = parts[0];
    const validProviders = ['google-oauth2', 'auth0'];
    if (!validProviders.includes(provider)) {
      return false;
    }
    return true;
  }


  private isValidMessage(message: string): boolean {
    return message.length > 0 && message.length <= 10000;
  }

}
