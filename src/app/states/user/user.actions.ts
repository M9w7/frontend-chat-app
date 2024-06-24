import { Friend, User } from "src/app/models/user.model";

export namespace UserActions {

  export class FetchMyUser {
    static readonly type = '[User] Fetch my user';
  }

  export class FetchMyFriends {
    static readonly type = '[User] Fetch my friends';
  }

  export class AddFriend {
    static readonly type = '[User] Add friend';
    constructor(public friendId: string) {}
  }

  export class SelectFriend {
    static readonly type = '[User] Select friend';
    constructor(public payload: {userId: string | null, friend: Friend | null}) {}
  }

  export class ClearSelectedFriend {
    static readonly type = '[User] Clear selected friend';
  }

  export class ToDataBase {
    static readonly type = '[User] Updating User in database';
  }

  export class UpdateMyUser {
    static readonly type = '[User] Update my user';
    constructor(public updates: Partial<User>) {}
  }

  

 
  export class FetchSearchResults {
    static readonly type = '[User] Fetch search results';
    constructor(public query: string) {}
  }
}

export namespace FavoriteActions {
  export class Add {
    static readonly type = '[Favorites] Add favorite';
    constructor(public userId: string) {}
  }

  export class Remove {
    static readonly type = '[Favorites] Remove favorite';
    constructor(public userId: string) {}
  }

  export class UpdateOrder {
    static readonly type = '[Favorites] Update order';
    constructor(public favorites: string[]) {}
  }

  export class Restore {
    static readonly type = '[Favorites] Restore favorites before modification';
    constructor(public favorites: string[]) {}
  }
}


export namespace SearchActions {
  export class FetchSearchResults {
    static readonly type = '[Search] Fetch results';
    constructor(public query: string) {}
  }

}