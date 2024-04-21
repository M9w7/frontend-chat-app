import { Message } from "src/app/models/message.model";

export class AddMessage {
  static readonly type = '[Message] Add item';
  constructor(public payload: Message) { }
}

export class MessageStream {
  static readonly type = '[Message] Stream';
}