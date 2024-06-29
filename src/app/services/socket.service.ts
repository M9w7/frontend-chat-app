import { Injectable } from '@angular/core';
import io, { Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';
import { Message } from 'src/app/models/message.model';
import validator from 'validator';
import { Chat } from 'src/app/models/chat.model';
import { Store } from '@ngxs/store';
import { MessageEventActions, SocketActions } from '../states/socket/socket.actions';
import { MessageEvent } from '../states/socket/socket.state';
import { format } from 'date-fns';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket = null!;
  private userId: string = "";
  private eMail: string = "";
  private connecting: boolean = false;

  constructor(private authService: AuthService, private store: Store) {
    this.authService.user$.subscribe(user => {
      if (user && user.sub && user.email) {
        this.userId = user.sub;
        this.eMail = user.email;
        this.connect();
        console.log('User ID: ' + this.userId);
      }
    });
  }

  public connect(): void {
    console.log('Connecting to socket');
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
    this.socket.emit('register', { userId: this.userId, eMail: this.eMail },  (response: any) => {
      if (response.status === 201) {
        console.log(response.message);
        this.store.dispatch(new SocketActions.Connected());
      } else {
        console.error(response.message);
        this.store.dispatch(new SocketActions.Error(response.message))
      }
    });

    this.socket.on('disconnect', (reason: string) => {
      console.log(`Socket has been disconnected. Reason: ${reason}`);
    });

  }

  public sendPrivateTextMessage(newMessage: Message, callback: (response: any) => void): void {
    if (!this.isValidMessageObject(newMessage)) {
      callback({ error: 'Invalid input' });
      return;
    }

    newMessage = {...newMessage};
    newMessage.content = this.makeMessageSafe(newMessage.content);


    // this.connect();
    this.socket.emit('private text message', { newMessage }, (response: any) => {
      console.log('Response:', response);
      callback(response);
    });
  }

  public receivePrivateTextMessage(): Observable<any> {
    return new Observable(observer => {
      if (!this.socket) {
        console.error('Socket is null');
        return;
      }
  
      this.socket.on('private text message receive', (data: any) => {
        const messageEvent: MessageEvent = {
          type: 'received',
          message: data.RECEIVED_MESSAGE,
          error: null 
        }
  
        // this.store.dispatch(new MessageEventActions.Receive(data.RECEIVED_MESSAGE));
        console.warn('Received:', data);
        observer.next(data);
      });
  
      return () => {
        this.socket.off('private text message receive');
      };
    });
  }

  /*public startNewChat(recipientId: string): Observable<any> {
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
  }*/

  public deleteChat(chat: Chat): Observable<any> {
    return new Observable(observer => {
      this.socket.emit('deleteChat', { chat }, (response: any) => {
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



  getCurrentDate(currentDate: Date): string {
    return format(new Date(), 'yyyy-MM-dd');
  }

  getCurrentTime(currentDate: Date): string {
    return format(new Date(), 'HH:mm:ss.SSS');
  }

  getTimestamp(): Date {
    const currentDate: Date = new Date()
    const date: string = this.getCurrentDate(currentDate);
    const time: string = this.getCurrentTime(currentDate);
    const dateAndTime: string = `${date}T${time}Z`;
    const timestamp: Date = new Date(dateAndTime);
    console.log("timestamp", timestamp)
    return timestamp;
  }

  private padZero(value: number, length: number = 2): string {
    let valueString = value.toString();
    while (valueString.length < length) {
      valueString = '0' + valueString;
    }
    return valueString;
  }

  getMessageId(senderId: string, receiverId: string): string {
    const currentDate: Date = new Date()
    console.log("messageId", `${senderId}-${receiverId}-${this.getCurrentDate(currentDate)}-${this.getCurrentTime(currentDate)}`)
    return `${senderId}-${receiverId}-${this.getCurrentDate(currentDate)}-${this.getCurrentTime(currentDate)}`;
  }

  getSenderId(): string {
    return this.userId;
  }

  // Message Validierung
  private isValidUserId(id: string): boolean {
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

  private isValidMessageObject(message: Message): boolean {
    if (!message.messageId || !message.senderId || !message.receiverId) {
      console.error('Required fields are missing');
      return false;
    }
    if (!this.isValidUserId(message.receiverId)) {
      console.error('Invalid receiver ID');
      return false;
    }
    if (!this.isValidUserId(message.senderId)) {
      console.error('Invalid sender ID');
      return false;
    }
    if (message.type !== 'text' && message.type !== 'image') {
      console.error('Invalid message type');
      return false;
    }
    if (message.type === 'text' && !this.isValidTextMessage(message.content)) {
      console.error('Invalid text message');
      return false;
    }
    if (message.type === 'image' && !this.isValidImageUrls(message.imageUrls)) {
      console.error('Invalid image URLs');
      return false;
    }
    if (!message.receiverId) {
      console.error('Invalid receiver ID');
      return false;
    }
    if (!message.senderId) {
      console.error('Invalid sender ID');
      return false;
    }
    if (!this.isValidMessage(message.content)) {
      console.error('Invalid message');
      return false;
    }
    return true;
  }

  private isValidTextMessage(text: string): boolean {
    return typeof text === 'string' && text.trim().length > 0 && text.length <= 10000;
  }

  private isValidImageUrls(urls: string[]): boolean {
    const urlPattern = /^https?:\/\/[\w-]+(\.[\w-]+)+[/#?]?.*$/; // Einfaches URL-Regex
    return urls.every(url => urlPattern.test(url));
  }

  private makeMessageSafe(message: string): string {
    return validator.escape(message);
  }

}


