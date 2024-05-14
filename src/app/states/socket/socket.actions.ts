import { Message } from "src/app/models/message.model";
import { ChatEvent, MessageEvent} from "./socket.state";
import { Chat } from "src/app/models/chat.model";

export namespace SocketActions {
    export class Connect {
        static readonly type = "[Socket] Connect";
    }

    export class Connected {
        static readonly type = "[Socket] Connected";
    }

    export class Disconnected {
        static readonly type = "[Socket] Disconnected";
    }

    export class Error {
        static readonly type = "[Socket] Error";
        constructor(public payload: string) { }
    }

    export class Message {
        static readonly type = "[Socket] Message";
        constructor(public payload: MessageEvent) { }
    }

    export class Chat {
        static readonly type = "[Socket] Chat";
        constructor(public payload: ChatEvent) { }
    }
}

export namespace MessageEventActions {
    export class Receive {
        static readonly type = "[MessageEvent] Receive";
        constructor(public payload: Message) { }
    }

    export class Sending {
        static readonly type = "[MessageEvent] Sending";
        constructor(public payload: Message) { }
    }

    export class Sent {
        static readonly type = "[MessageEvent] Sent";
        constructor(public payload: Message) { }
    }

    export class Error {
        static readonly type = "[MessageEvent] Error";
        constructor(public payload: string) { }
    }
}

export namespace ChatEventActions {
    export class Create {
        static readonly type = "[ChatEvent] Create";
        constructor(public payload: Chat) { }
    }

    export class Delete {
        static readonly type = "[ChatEvent] Delete";
        constructor(public payload: Chat) { }
    }

    export class Update {
        static readonly type = "[ChatEvent] Update";
        constructor(public payload: Chat) { }
    }

    export class Error {
        static readonly type = "[ChatEvent] Error";
        constructor(public payload: string) { }
    }
}
