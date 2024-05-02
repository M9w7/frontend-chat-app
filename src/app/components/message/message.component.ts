import { Component, ElementRef, Input, OnInit, SimpleChanges, ViewChild, inject } from '@angular/core';
import { MessageHeadComponent } from '../message-head/message-head.component';
import { MessageBodyComponent } from '../message-body/message-body.component';
import { MessageFooterComponent } from '../message-footer/message-footer.component';
import { Message, MessageGroup, Messages } from 'src/app/models/message.model';
import { Select, Store } from '@ngxs/store';
import { Observable, Subject, distinctUntilChanged, filter, map, takeUntil } from 'rxjs';
import { MessageState, MessageStateModel } from 'src/app/states/message/message.state';
import { MessageImageComponent } from '../message-image/message-image.component';
import { DatePipe } from '@angular/common';
import { MessageImageGalleryComponent } from '../message-image-gallery/message-image-gallery.component';



@Component({
  selector: 'app-message',
  standalone: true,
  imports: [DatePipe, MessageHeadComponent, MessageBodyComponent, MessageFooterComponent, MessageImageComponent, MessageImageGalleryComponent],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
})
export class MessageComponent implements OnInit {
  @Select(MessageState.getAllMessages) messageGroups$: Observable<{[groupId: string]: MessageGroup}> | undefined;
  private destroy$: Subject<boolean> = new Subject<boolean>();

  
  @Input() GroupId: string = "";
  public groupId: string = "";
  public msgId: string = "";
  public messageGroup: MessageGroup = {} as MessageGroup;
  public messages: Message[] = [];
  
  constructor(private store: Store) {}

  ngOnInit(): void {
    this.groupId = this.GroupId
    
    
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