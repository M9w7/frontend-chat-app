import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { FavoriteActions, UserActions } from './user.actions';
import { Friend, User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user.service';
import _ from 'lodash';
import { tap, catchError } from 'rxjs/operators';
import { take } from 'rxjs/operators';
import { AuthService } from '@auth0/auth0-angular'; 
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';






export type UserStateModel = {
  myUser: User;
  myFriends: { [userId: string]: Friend };
  selectedFriend: Friend | null;
  statusMyUser: "pending" | "loading" | "success" | "error";
  statusMyFriends: "pending" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: UserStateModel = {
  myUser: {} as User,
  myFriends: {} as { [userId: string]: Friend},
  selectedFriend: null,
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
  constructor(private userService: UserService, public authService: AuthService,) { }

  @Action(UserActions.FetchMyUser)
  fetchMyUser({ patchState }: StateContext<UserStateModel>) {
    patchState({
      statusMyUser: 'loading',
      error: undefined,
    });

    return this.authService.user$.pipe(
      switchMap(user => {
        if (!user || !user.sub) {
          throw new Error('User or user.sub is undefined');
        }

        const userId = user.sub;

        return this.userService.fetchMyUser(userId).pipe(
          tap(
            (fetchedUser: User) => {
              console.log('Fetched User:', fetchedUser); // Log fetched user data
              patchState({
                myUser: fetchedUser,
                statusMyUser: 'success',
                error: undefined,
              });
            },
            (error: any) => {
              patchState({
                statusMyUser: 'error',
                error: error.message || 'Failed to fetch user',
              });
            }
          ),
          catchError(error => {
            patchState({
              statusMyUser: 'error',
              error: error.message || 'Failed to fetch user',
            });
            return of(null); // Return observable to continue flow
          })
        );
      })
    );
  }

  
  @Action(UserActions.FetchMyFriends)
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

  @Action(UserActions.UpdateMyUser)
updateMyUser({ getState, patchState }: StateContext<UserStateModel>, { updates }: UserActions.UpdateMyUser) {
  const state = getState();
  const userId = state.myUser.userId;

  return this.userService.updateMyUser(userId, updates).pipe(
    tap((updatedUser: User) => {
      patchState({
        myUser: {
          ...state.myUser,
          ...updatedUser
        }
      });
    }),
    catchError(error => {
      console.error('Failed to update user', error);
      // Handle the error appropriately in your state
      return of(null); // Return observable to continue flow
    })
  );
}
/*   @Action(UserActions.UpdateMyUser)
  updateMyUser({ getState, patchState }: StateContext<UserStateModel>, { updates }: UserActions.UpdateMyUser) {
    const state = getState();
    patchState({
      myUser: {
        ...state.myUser,
        ...updates
      }
    });
  } */

  @Action(UserActions.ToDataBase)
  toDataBase({ getState }: StateContext<UserStateModel>) {
    const state = getState();
    console.log("Sending to database", state.myUser);
  }

  @Action(UserActions.SelectFriend)
  selectFriend(ctx: StateContext<UserStateModel>, { userId }: UserActions.SelectFriend) {
    const state = ctx.getState()
    const selectedFriend = state.myFriends[userId];
    ctx.patchState({
      selectedFriend: selectedFriend
    });
  }

  // @Action(UserActions.UpdateMyFavorites)
  // updateMyFavorites({ getState, patchState }: StateContext<UserStateModel>, { favorites }: UpdateMyFavorites) {
  //   const state = getState();
  //   let myUser: User = { ...state.myUser }; // Erstellen Sie eine Kopie des myUser-Objekts
  //   myUser.favorites = favorites;
  //   patchState({
  //     myUser: myUser
  //   });
  // }

  @Action(FavoriteActions.Add)
  addFavorite({ getState, patchState }: StateContext<UserStateModel>, { userId }: FavoriteActions.Add) {
    const state = getState();
    let myUser: User = { ...state.myUser }; // Erstellen Sie eine Kopie des myUser-Objekts
    myUser.favorites = [userId, ...myUser.favorites];
    patchState({
      myUser: myUser
    });
  }

  @Action(FavoriteActions.UpdateOrder)
  updateFavoriteOrder(ctx: StateContext<UserStateModel>, { favorites }: FavoriteActions.UpdateOrder) {
    const state = ctx.getState();
    ctx.patchState({
      myUser: {
        ...state.myUser,
        favorites: favorites
      }
    });
  }

  @Action(FavoriteActions.Remove)
  removeFavorite({ getState, patchState }: StateContext<UserStateModel>, { userId }: FavoriteActions.Remove) {
    const state = getState();
    let myUser: User = { ...state.myUser };
    myUser.favorites = myUser.favorites.filter((favoriteUserId: string) => favoriteUserId !== userId);
    patchState({
      myUser: myUser
    });
  }

  
 @Selector([UserState]) 
 static getMyUser(state: UserStateModel) : User {
    return state.myUser;
  }

  @Selector([UserState])
  static getMyFavorites(state: UserStateModel): Friend[] {
    return state.myUser.favorites.map(favoriteId => state.myFriends[favoriteId]);
  }

  @Selector([UserState])
  static getMyFriends(state: UserStateModel) : { [userId: string]: Friend } {
    return state.myFriends;
  }

  @Selector([UserState])
  static getSelectedFriend(state: UserStateModel) : Friend | null {
    return state.selectedFriend;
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
