import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { CloseDeleteModal, CloseFavoritModal, ShowDeleteModal, ShowFavoritModal } from './component.action';

export type ComponentStateModel = {
    favoritModal: boolean;
    deleteModal: boolean;
}

const initialState: ComponentStateModel = {
    favoritModal: false,
    deleteModal: false
}

@State<ComponentStateModel>({
  name: 'component',
  defaults: initialState
})
@Injectable()
export class ComponentState {
  constructor() { }


  @Action(CloseFavoritModal)
  closeFavoriteModal(ctx: StateContext<ComponentStateModel>) {
    ctx.patchState({
      favoritModal: false
    });
  }

  @Action(ShowFavoritModal)
  showFavoriteModal(ctx: StateContext<ComponentStateModel>) {
    ctx.patchState({
      favoritModal: true
    });
  }

  @Selector()
  static getFavoriteModal(state: ComponentStateModel) {
    return state.favoritModal;
  }

  @Action(CloseDeleteModal)
  closeDeleteModal(ctx: StateContext<ComponentStateModel>) {
    ctx.patchState({
      deleteModal: false
    });
  }

  @Action(ShowDeleteModal)
  showDeleteModal(ctx: StateContext<ComponentStateModel>) {
    ctx.patchState({
      deleteModal: true
    });
  }

  @Selector()
  static getDeleteModal(state: ComponentStateModel) {
    return state.deleteModal;
  }
}