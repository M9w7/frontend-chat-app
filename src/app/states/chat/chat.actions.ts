import { Chat } from "src/app/models/chat.model";

export namespace ChatActions {
	export class Add {
		static readonly type = "[ChatActions] Add";
		constructor(public payload: Chat) {}
	}

	export class Update {
		static readonly type = "[ChatActions] Edit";
		constructor(public payload: { updatedChat: Chat; chatId: string }) {}
	}

	export class Get {
		static readonly type = "[ChatActions] Fetch All";
	}

	export class Delete {
		static readonly type = "[ChatActions] Delete";
		constructor(public chatId: string) {}
	}

	export class Select {
		static readonly type = "[ChatActions] Select";
		constructor(public chatId: string) {}
	}

	export class Clear {
		static readonly type = "[ChatActions] Clear";
	}

	export class Success {
		static readonly type = "[ChatActions] Success";
	}

	export class Error {
		static readonly type = "[ChatActions] Error";
		constructor(public payload: string, public context?: any) {}
	}
}
