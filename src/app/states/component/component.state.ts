import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { CloseFavoritModal, ShowFavoritModal } from './component.action';

export type ComponentStateModel = {
    favoritModal: boolean;
}

const initialState: ComponentStateModel = {
    favoritModal: false
}

@State<ComponentStateModel>({
  name: 'component',
  defaults: initialState
})
@Injectable()
export class ComponentState {
  constructor() { }


  @Action(CloseFavoritModal)
  closeModal(ctx: StateContext<ComponentStateModel>) {
    ctx.patchState({
      favoritModal: false
    });
  }

  @Action(ShowFavoritModal)
  showModal(ctx: StateContext<ComponentStateModel>) {
    ctx.patchState({
      favoritModal: true
    });
  }

  @Selector()
  static getFavoritModal(state: ComponentStateModel) {
    return state.favoritModal;
  }
}