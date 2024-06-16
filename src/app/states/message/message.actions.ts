import { Message } from "src/app/models/message.model";
export namespace MessageActions {
  export class Add {
    static readonly type = '[Message] Add Message';
    constructor(public payload: Message) { }
  }

  // export class MessageStream {
  //   static readonly type = '[Message] Stream';
  // }

  export class Get {
    static readonly type = '[Message] Get messages for a chat from database';
    constructor(public payload: string) { }
  }

  export class Update {
    static readonly type = '[Message] Update';
    constructor(public messageId: string, public updates: Partial<Message>) {}
  }

  export class Clear {
    static readonly type = '[Message] Clear Message State';
  }

  export class Success {
    static readonly type = '[Message] Success';
  }
}