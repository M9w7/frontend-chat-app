import { Friend, User } from "src/app/models/user.model";

// Namespace for actions related to user management
export namespace UserActions {

  // Action to fetch the current user's data
  export class FetchMyUser {
    static readonly type = '[User] Fetch my user';
  }

  // Action to fetch the current user's friends
  export class FetchMyFriends {
    static readonly type = '[User] Fetch my friends';
  }

  // Action to add a friend for the current user
  export class AddFriend {
    static readonly type = '[User] Add friend';
    constructor(public friendId: string) {}
  }

  // Action to select a specific friend
  export class SelectFriend {
    static readonly type = '[User] Select friend';
    constructor(public payload: {userId: string | null, friend: Friend | null}) {}
  }

  // Action to clear the selected friend
  export class ClearSelectedFriend {
    static readonly type = '[User] Clear selected friend';
  }

  // Action to update the user's data in the database
  export class ToDataBase {
    static readonly type = '[User] Updating User in database';
  }

  // Action to update specific fields of the current user's data
  export class UpdateMyUser {
    static readonly type = '[User] Update my user';
    constructor(public updates: Partial<User>) {}
  }

  // Action to fetch search results based on a query
  export class FetchSearchResults {
    static readonly type = '[User] Fetch search results';
    constructor(public query: string) {}
  }
}

// Namespace for actions related to favorites management
export namespace FavoriteActions {
  
  // Action to add a user as a favorite
  export class Add {
    static readonly type = '[Favorites] Add favorite';
    constructor(public userId: string) {}
  }

  // Action to remove a user from favorites
  export class Remove {
    static readonly type = '[Favorites] Remove favorite';
    constructor(public userId: string) {}
  }

  // Action to update the order of favorites
  export class UpdateOrder {
    static readonly type = '[Favorites] Update order';
    constructor(public favorites: string[]) {}
  }

  // Action to restore favorites to a previous state before modification
  export class Restore {
    static readonly type = '[Favorites] Restore favorites before modification';
    constructor(public favorites: string[]) {}
  }
}

// Namespace for actions related to search operations
export namespace SearchActions {
  
  // Action to fetch search results based on a query
  export class FetchSearchResults {
    static readonly type = '[Search] Fetch results';
    constructor(public query: string) {}
  }

}
