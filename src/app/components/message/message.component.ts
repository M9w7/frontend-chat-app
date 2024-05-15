import { Component, Input, OnInit } from '@angular/core';
import { Message, MessageGroup } from 'src/app/models/message.model';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, filter, map, takeUntil } from 'rxjs';
import { MessageState } from 'src/app/states/message/message.state';
import { MessageImageComponent } from '../message-image/message-image.component';
import { DatePipe } from '@angular/common';
import { AvatarComponent } from '../avatar/avatar.component';



@Component({
  selector: 'app-message',
  standalone: true,
  imports: [DatePipe, MessageImageComponent, AvatarComponent],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent implements OnInit {
  @Select(MessageState.getAllMessages) messageGroups$: Observable<{[groupId: string]: MessageGroup}> | undefined;
  private destroy$: Subject<boolean> = new Subject<boolean>();
  
  @Input() GroupId: string = "";
  @Input() UserName: string | undefined;
  @Input() AvatarUrl: string | undefined;

  public groupId: string = "";
  public msgId: string = "";
  public messageGroup: MessageGroup = {} as MessageGroup;
  public messages: Message[] = [];
  public userName: string | undefined;
  public avatarUrl: string | undefined;
  
  constructor(private store: Store) {}

  ngOnInit(): void {
    this.groupId = this.GroupId
    this.userName = this.UserName;
    this.avatarUrl = this.AvatarUrl;
    
    
    this.messageGroups$!
    .pipe(
      map(messageGroups => messageGroups[this.groupId]),
      distinctUntilChanged(),
      filter(messageGroup => !!messageGroup),
      takeUntil(this.destroy$)
    )
    .subscribe((messageGroup: MessageGroup) => {
      this.messageGroup = messageGroup;
      this.messages = [];
      for (let message of this.messageGroup.messages) {
        this.messages.push(message)      
      }    
    });
  }

  ngOnDestory(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

}