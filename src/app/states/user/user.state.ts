import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector, Store } from '@ngxs/store';
import { FavoriteActions, UserActions, SearchActions } from './user.actions'; // Hier importieren
import { Friend, User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user.service';
import _ from 'lodash';
import { catchError, of, skip, switchMap, tap } from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';
import { HttpResponse } from '@angular/common/http';
import { ShowToast } from '../component/component.action';

export type UserStateModel = {
  myUser: User;
  myFriends: { [userId: string]: Friend };
  selectedFriend: Friend | null;
  statusMyUser: "pending" | "loading" | "success" | "error";
  statusMyFriends: "pending" | "loading" | "success" | "error";
  error: string | null;
  searchResults: Friend[] | null;
};

const initialState: UserStateModel = {
  myUser: {} as User,
  myFriends: {} as { [userId: string]: Friend },
  selectedFriend: null,
  statusMyUser: "pending",
  statusMyFriends: "pending",
  error: null,
  searchResults: null,
};

@State<UserStateModel>({
  name: 'user',
  defaults: initialState,
})
@Injectable()
export class UserState {
  constructor(private store: Store, private userService: UserService, public authService: AuthService) {}

  @Action(UserActions.FetchMyUser)
  fetchMyUser({ patchState }: StateContext<UserStateModel>) {
    patchState({
      statusMyUser: 'loading',
      error: undefined,
    });

    return this.authService.user$.pipe(
      switchMap(user => {
        if (!user || !user.sub) {
          patchState({
            statusMyUser: 'error',
            error: 'User or user.sub is undefined',
          });
          return of(null);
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
    statusMyFriends: "loading",
  });

  return this.authService.user$.pipe(
    switchMap(user => {
      if (!user || !user.sub) {
        patchState({
          statusMyFriends: 'error',
          error: 'User or user.sub is undefined',
        });
        return of(null);
      }

      return this.userService.fetchMyFriends(user.sub).pipe(
        tap(
          (myFriends: any[]) => {
            console.log('Fetched Friends:', myFriends); // Log fetched friends data

            // Transformieren der Daten
            const transformedFriends = myFriends.map(friend => ({
              ...friend,
              username: friend.username // Transform username to username
            }));

            patchState({
              myFriends: _.fromPairs(transformedFriends.map(friend => [friend.userId, friend])),
              statusMyFriends: "success",
            });
          },
          (error: any) => {
            patchState({
              statusMyFriends: 'error',
              error: error.message || 'Failed to fetch friends',
            });
          }
        ),
        catchError(error => {
          patchState({
            statusMyFriends: 'error',
            error: error.message || 'Failed to fetch friends',
          });
          return of(null); 
        })
      );
    })
  );
}

@Action(UserActions.AddFriend) 
addFriend(ctx: StateContext<UserStateModel>, { friendId } : UserActions.AddFriend) {
  const state = ctx.getState();
  const myUser: User = { ...state.myUser }; 
  myUser.friends = [friendId, ...myUser.friends];

  ctx.patchState({
    myUser: myUser,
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

@Action(SearchActions.FetchSearchResults)
fetchSearchResults({ patchState }: StateContext<UserStateModel>, { query }: SearchActions.FetchSearchResults) {
  return this.authService.user$.pipe(
    switchMap(user => {
      if (!user || !user.sub) {
        patchState({
          searchResults: [],
          error: 'User or user.sub is undefined',
        });
        return of([]);
      }

      return this.userService.fetchSearchResults(user.sub, query).pipe(
        tap((response: HttpResponse<Friend[]>) => {
          if (response.status === 204) {
            this.store.dispatch(new ShowToast('No results found for this search.', 'error'));
          }

          else if (!Array.isArray(response.body)) {
            throw new Error('Unexpected response format: Results are not an array.');
          }

          const transformedResults = response.body?.map(result => ({
            ...result,
            username: result.username, // Ensure 'username' is used here
          }));

          console.log("Transformed Results:", transformedResults)
          patchState({
            searchResults: transformedResults,
          });

          console.log('Fetched Search Results:', transformedResults); // Log fetched results
        }),
        catchError(error => {
          patchState({
            searchResults: [],
            error: error.message || 'Failed to fetch search results',
          });

          this.store.dispatch(new ShowToast('Server Error', 'error'));
          console.error('Error fetching search results:', error); // Log error
          return of(null); // Return observable to continue flow
        })
      );
    })
  );
}
  @Action(UserActions.ToDataBase)
  toDataBase({ getState }: StateContext<UserStateModel>) {
    const state = getState();
    console.log("Sending to database", state.myUser);
  }

  @Action(UserActions.SelectFriend)
  selectFriend(ctx: StateContext<UserStateModel>, { payload }: UserActions.SelectFriend) {
    const state = ctx.getState();
    let selectedFriend: Friend = {} as Friend
    if (payload.userId) {
      selectedFriend = 
      selectedFriend = state.myFriends[payload.userId!];
      if (!selectedFriend) {
        //TODO Fallback logic, dass wenn kein Freund gefunden wird, der Endpunkt friends/userId abgerufen wird. Wenn dann immer noch Fehler, dann Toast
        console.error('Friend not found in myFriends');
        return;
      }
    } else if (payload.friend) {
      selectedFriend = payload.friend
    }

    ctx.patchState({
      selectedFriend: selectedFriend,
    });
  }

  @Action(UserActions.ClearSelectedFriend)
  clearSelectedFriend(ctx: StateContext<UserStateModel>) {
    ctx.patchState({
      selectedFriend: null,
    });
  }

  @Action(FavoriteActions.Add)
  addFavorite({ getState, patchState }: StateContext<UserStateModel>, { userId }: FavoriteActions.Add) {
    const state = getState();
    const myUser: User = { ...state.myUser }; // Erstellen Sie eine Kopie des myUser-Objekts
    myUser.favorites = [userId, ...myUser.favorites];
    patchState({
      myUser: myUser,
    });
  }

  @Action(FavoriteActions.UpdateOrder)
  updateFavoriteOrder(ctx: StateContext<UserStateModel>, { favorites }: FavoriteActions.UpdateOrder) {
    const state = ctx.getState();
    ctx.patchState({
      myUser: {
        ...state.myUser,
        favorites: favorites,
      },
    });
  }

  @Action(FavoriteActions.Remove)
  removeFavorite({ getState, patchState }: StateContext<UserStateModel>, { userId }: FavoriteActions.Remove) {
    const state = getState();
    const myUser: User = { ...state.myUser };
    myUser.favorites = myUser.favorites.filter((favoriteUserId: string) => favoriteUserId !== userId);
    patchState({
      myUser: myUser,
    });
  }

  @Action(FavoriteActions.Restore)
  restoreFavorite(ctx: StateContext<UserStateModel>, { favorites }: FavoriteActions.Restore) {
    const state = ctx.getState();
    ctx.patchState({
      myUser: {
        ...state.myUser,
        favorites: favorites,
      },
    });
  }


  @Selector([UserState])
  static getMyUser(state: UserStateModel): User {
    return state.myUser;
  }

  @Selector([UserState])
  static getMyFavorites(state: UserStateModel): Friend[] {
    return state.myUser.favorites
      .map(favoriteId => state.myFriends[favoriteId])
      .filter(friend => friend !== undefined && friend !== null);
  }

  @Selector([UserState])
  static getMyFriends(state: UserStateModel): { [userId: string]: Friend } {
    return state.myFriends;
  }

  @Selector([UserState])
  static getSelectedFriend(state: UserStateModel): Friend | null {
    return state.selectedFriend;
  }

  @Selector([UserState])
  static getFriendById(state: UserStateModel): (userId: string) => Friend {
    //TODO: Fallback Logic, dass wenn kein Freund gefunden wird, der Endpunkt friends/userId abgerufen wird
    return (userId: string) => state.myFriends[userId];
  }

  @Selector([UserState])
  static getMyFriendsArray(state: UserStateModel): Friend[] {
    return Object.values(state.myFriends);
  }

  @Selector([UserState])
  static getMyUserStatus(state: UserStateModel): "pending" | "loading" | "success" | "error" {
    return state.statusMyUser;
  }

  @Selector([UserState])
  static getMyFriendsStatus(state: UserStateModel): "pending" | "loading" | "success" | "error" {
    return state.statusMyFriends;
  }

  @Selector([UserState])
  static getSearchResults(state: UserStateModel): Friend[] | null {
    return state.searchResults;
  }
}
