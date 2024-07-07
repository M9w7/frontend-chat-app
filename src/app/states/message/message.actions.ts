import { Message } from "src/app/models/message.model";
export namespace MessageActions {
	export class Add {
		static readonly type = "[Message] Add Message";
		constructor(public payload: Message) {}
	}

	export class Get {
		static readonly type = "[Message] Get messages for a chat from database";
		constructor(public payload: string) {}
	}

	export class Update {
		static readonly type = "[Message] Update";
		constructor(
			public messageId: string,
			public updates: Partial<Message>,
		) {}
	}

	export class Clear {
		static readonly type = "[Message] Clear Message State";
	}

	export class Success {
		static readonly type = "[Message] Success";
	}

	export class Error {
		static readonly type = "[Message] Error";
		constructor(public payload: string, public context?: any) {}
	}
}
