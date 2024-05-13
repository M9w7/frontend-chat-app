import { User } from "src/app/models/user.model";

export class FetchMyUser {
  static readonly type = '[User] Fetch my user';
}

export class FetchMyFriends {
  static readonly type = '[User] Fetch my friends';
}

export class UpdateMyUser {
  static readonly type = '[User] Update my user';
  constructor(public updates: Partial<User>) {}
}

export class UpdateMyFavorites {
  static readonly type = '[User] Update my favorites';
  constructor(public favorites: string[]) {}
}