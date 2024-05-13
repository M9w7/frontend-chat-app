import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { FetchMyFriends, FetchMyUser, UpdateMyFavorites, UpdateMyUser } from './user.actions';
import { Friend, User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user.service';
import _ from 'lodash';

export type UserStateModel = {
  myUser: User;
  myFriends: { [userId: string]: Friend };
  statusMyUser: "pending" | "loading" | "success" | "error";
  statusMyFriends: "pending" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: UserStateModel = {
  myUser: {} as User,
  myFriends: {} as { [userId: string]: Friend},
  statusMyUser: "pending",
  statusMyFriends: "pending",
  error: null
}

@State<UserStateModel>({
  name: 'user',
  defaults: initialState
})
@Injectable()
export class UserState {
  constructor(private userService: UserService) { }

  @Action(FetchMyUser)
  fetchMyUser({ patchState }: StateContext<UserStateModel>) {
    patchState({
      statusMyUser: "loading"
    });

    const myUser = this.userService.demoEndpointMyUser();
    console.log(myUser)
    patchState({
      myUser,
      statusMyUser: "success"
    });
  }

  @Action(FetchMyFriends)
  fetchMyFriends({ patchState }: StateContext<UserStateModel>) {
    patchState({
      statusMyFriends: "loading"
    });

    const myFriends = this.userService.demoEndpointMyFriends();
    patchState({
      myFriends: _.fromPairs(myFriends.map(friend => [friend.userId, friend])),
      statusMyFriends: "success"
    });
  }

  @Action(UpdateMyUser)
  updateMyUser({ getState, patchState }: StateContext<UserStateModel>, { updates }: UpdateMyUser) {
    const state = getState();
    patchState({
      myUser: {
        ...state.myUser,
        ...updates
      }
    });
  }

  @Action(UpdateMyFavorites)
  updateMyFavorites({ getState, patchState }: StateContext<UserStateModel>, { favorites }: UpdateMyFavorites) {
    const state = getState();
    let myUser: User = { ...state.myUser }; // Erstellen Sie eine Kopie des myUser-Objekts
    myUser.favorites = favorites;
    patchState({
      myUser: myUser
    });
  }

 @Selector([UserState]) 
 static getMyUser(state: UserStateModel) : User {
    return state.myUser;
  }

  @Selector([UserState])
  static getMyFriends(state: UserStateModel) : { [userId: string]: Friend } {
    return state.myFriends;
  }

  @Selector([UserState])
  static getFriendById(state: UserStateModel) : (userId: string) => Friend {
    return (userId: string) => state.myFriends[userId];
  }

  @Selector([UserState])
  static getMyFriendsArray(state: UserStateModel) : Friend[] {
    return Object.values(state.myFriends);
  }

  @Selector([UserState])
  static getMyUserStatus(state: UserStateModel) : "pending" | "loading" | "success" | "error" {
    return state.statusMyUser;
  }

  @Selector([UserState])
  static getMyFriendsStatus(state: UserStateModel) : "pending" | "loading" | "success" | "error" {
    return state.statusMyFriends;
  }

}
