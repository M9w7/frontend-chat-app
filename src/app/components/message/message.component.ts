import { Component, Input, OnInit, inject } from '@angular/core';
import { MessageHeadComponent } from '../message-head/message-head.component';
import { MessageBodyComponent } from '../message-body/message-body.component';
import { MessageFooterComponent } from '../message-footer/message-footer.component';
import { Message, MessageGroup, Messages } from 'src/app/models/message.model';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { MessageState, MessageStateModel } from 'src/app/states/message/message.state';
import { MessageImageComponent } from '../message-image/message-image.component';
import { DatePipe } from '@angular/common';
import { MessageImageGalleryComponent } from '../message-image-gallery/message-image-gallery.component';
import { trigger, state, style, animate, transition } from '@angular/animations';
// import { BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { AnimationEvent } from '@angular/animations';
import {HostBinding} from '@angular/core';


@Component({
  selector: 'app-message',
  standalone: true,
  imports: [DatePipe, MessageHeadComponent, MessageBodyComponent, MessageFooterComponent, MessageImageComponent, MessageImageGalleryComponent],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css',
  animations: [
    trigger('changeState', [
      state(
        'fadeIn',
        style({
          opacity: 1,
        }),
      ),
      state(
        'fadeOut',
        style({
          opacity: 0,
          display: 'none',
        }),
      ),
      transition('fadeIn => fadeOut', [animate('0.5s')]),
      transition('fadeOut => fadeIn', [animate('0.5s')]),
    ])
  ]
})
export class MessageComponent implements OnInit {

  currentState = 'state1';
  changeState() {
    console.log("currentState:", this.currentState);
    this.currentState = this.currentState === 'state1' ? 'state2' : 'state1';
    console.log("currentState:", this.currentState);
  }


  public fadeIn = true;
  
  @Input() GroupId: string = "";
  public groupId: string = "";
  public msgId: string = "";
  public messageGroup: MessageGroup = {} as MessageGroup;
  public messages: Message[] = [];

  constructor(private store: Store) {
   }

  ngOnInit(): void {
    this.groupId = this.GroupId
    // this.msgId = this.MsgId
    // this.message = this.store.selectSnapshot(MessageState.getMessageById)(this.msgId, this.groupId) as Message

    this.messageGroup = this.store.selectSnapshot(MessageState.getMessageGroupById)(this.groupId) as MessageGroup
    this.messages = this.messageGroup.messages

    console.log("Message_Component groupId:", this.groupId);
    console.log("Message_Component msgId:", this.msgId);
    console.log("Message_Component messageGroup:", this.messageGroup);
    console.log("Message_Component messages:", this.messages);

    
    setTimeout(() => {this.fadeIn = !this.fadeIn;}, 5000);


    // setTimeout(() => this.changeState(), 1000);

  }

  animationDone(event: AnimationEvent) {
    console.log('Animation ended', event);
  }

    onAnimationEvent(event: AnimationEvent) {
    // openClose is trigger name in this example
    console.warn(`Animation Trigger: ${event.triggerName}`);
    // phaseName is "start" or "done"
    console.warn(`Phase: ${event.phaseName}`);
    // in our example, totalTime is 1000 (number of milliseconds in a second)
    console.warn(`Total time: ${event.totalTime}`);
    // in our example, fromState is either "open" or "closed"
    console.warn(`From: ${event.fromState}`);
    // in our example, toState either "open" or "closed"
    console.warn(`To: ${event.toState}`);
    // the HTML element itself, the button in this case
    console.warn(`Element: ${event.element}`);
  }
}

