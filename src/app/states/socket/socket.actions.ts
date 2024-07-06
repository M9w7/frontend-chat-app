import { Message } from "src/app/models/message.model";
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
		constructor(
			public payload: string,
			public context?: any,
		) {}
	}
}

export namespace MessageEventActions {
	export class Receive {
		static readonly type = "[Socket] Receive";
		constructor(public payload: Message) {}
	}

	export class Sending {
		static readonly type = "[Socket] Sending";
		constructor(public payload: Message) {}
	}

	export class Sent {
		static readonly type = "[Socket] Sent";
		constructor(public payload: Message) {}
	}

	export class Error {
		static readonly type = "[Socket] Error";
		constructor(
			public payload: string,
			public context?: any,
		) {}
	}
}

export namespace ChatEventActions {
	export class Delete {
		static readonly type = "[Socket] Delete";
		constructor(public payload: { chat: Chat; senderId: string; receiverId: string }) {}
	}

	export class Error {
		static readonly type = "[Socket] Error";
		constructor(
			public payload: string,
			public context?: any,
		) {}
	}
}
