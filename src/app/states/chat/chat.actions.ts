// export class ChatAction {
//   static readonly type = '[Chat] Add item';
//   constructor(public payload: string) { }
// }

import { Chat } from "src/app/models/chat.model";

export namespace Chats {
  export class Add {
    static readonly type = '[Chats] Add';
    constructor(public payload: Chat) {}
  }

  export class Update {
    static readonly type = '[Chats] Edit';
    constructor(public payload: {updatedChat: Chat, chatId: string}) {}
  }

  export class Get {
    static readonly type = '[Chats] Fetch All';
  }

  export class Delete {
    static readonly type = '[Chats] Delete';
    constructor(public chatId: string) {}
  }

  export class Select {
    static readonly type = '[Chats] Select';
    constructor(public chatId: string) {}
  }

  export class Clear {
    static readonly type = '[Chats] Clear';
  }

  export class Success {
    static readonly type = '[Chats] Update Success';
  }

  export class Error {
    static readonly type = '[Chats] Error';
    constructor(public error: any) {}
  }
}
