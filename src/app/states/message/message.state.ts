import { Injectable } from '@angular/core';

import { Action, Selector, State, StateContext, Store } from '@ngxs/store';

import { AddMessage, MessageStream } from './message.actions';
import { MessageService } from 'src/app/services/message.service';
import { Message, Messages } from 'src/app/models/message.model';

// @Injectable({
//   providedIn: 'root'
// })

const demo: Message[] = [
    {
      message_id: "1",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "image",
      textMessage: "Hallo Moritz 😊",
      imageUrls: ["./../../../assets/avatars/user_1.jpg"],
      documentUrls: null
    },
    {
      message_id: "2",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "image",
      textMessage: "I'm working from home today! 😅",
      imageUrls: ["./../../../assets/avatars/user_1.jpg", "./../../../assets/avatars/user_2.jpg"],
      documentUrls: null
    },
    {
      message_id: "3",
      chat_id: "1",
      sender_id: "1",
      reciever_id: "2",
      timestamp: new Date(),
      type: "text",
      textMessage: "That's awesome. I think our users will really appreciate the improvements.",
      imageUrls: null,
      documentUrls: null
    }
  ]

export type MessageStateModel = {
  messages: Message[];
  status: "pending" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: MessageStateModel = {
  messages: demo,
  status: "pending",
  error: null
}


@State<MessageStateModel>({
  name: 'messageState',
  defaults: initialState
})

@Injectable()
export class MessageState {
  

  constructor(private messageService: MessageService , private store: Store) { }

  @Action(MessageStream) 
  messageStream({ patchState }: StateContext<MessageStateModel>, state: MessageStateModel) {
    // const newMessage: Message = {
    //   message_id: "4",
    //   chat_id: "1",
    //   sender_id: "1",
    //   reciever_id: "2",
    //   timestamp: new Date(),
    //   type: "text",
    //   textMessage: "This is a new message",
    //   imageUrls: null,
    //   documentUrls: null
    // };

    const newMessage = this.messageService.demoEndpoint();

    this.store.dispatch(new AddMessage(newMessage));

    console.log("newMessage", newMessage);

    // patchState({
    //   status: "loading",
    //   error: null,
    //   messages: [...state.messages, newMessage]
    // });
  }


  @Action(AddMessage)
  addMessage({ getState, patchState }: StateContext<MessageStateModel>, { payload }: AddMessage) {
    const state = getState();
    patchState({
      messages: [...state.messages, payload]
    });
  }

  @Selector()
  getAllMessages(state: MessageStateModel): Message[] {
    return state.messages;
  }

  @Selector()
  getMessageById(id: string, state: MessageStateModel): Message | undefined {
    return state.messages.find((message: Message) => message.message_id === id);
  }
}
