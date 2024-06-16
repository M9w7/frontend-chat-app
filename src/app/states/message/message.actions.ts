import { Message } from "src/app/models/message.model";

export class AddMessage {
  static readonly type = '[Message] Add item';
  constructor(public payload: Message) { }
}

export class MessageStream {
  static readonly type = '[Message] Stream';
}

export class LoadMessagesFromDatabase {
  static readonly type = '[Message] Load messages from database';
  constructor(public payload: number) { }
}

export class UpdateMessage {
  static readonly type = '[Message] Update';
  constructor(public messageId: string, public updates: Partial<Message>) {}
}

export class ClearMessageState {
  static readonly type = '[Message] Clear state';
}