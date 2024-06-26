import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { CloseDeleteModal, CloseFavoritModal, CloseToast, ShowDeleteModal, ShowFavoritModal, ShowToast } from './component.action';
import { patch } from '@ngxs/store/operators';


export type ToastModel = {
    id: number;
    message: string;
    type: "success" | "error";
    timeoutId: ReturnType<typeof setTimeout>;
}

export type ComponentStateModel = {
    favoritModal: boolean;
    deleteModal: boolean;
    toastCount: number;
    toasts: ToastModel[];
}

const initialState: ComponentStateModel = {
    favoritModal: false,
    deleteModal: false,
    toastCount: 0,
    toasts: [],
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

  @Action(ShowToast)
  showToast(ctx: StateContext<ComponentStateModel>, { message, type }: ShowToast) {
    const state = ctx.getState();

    const timeoutId = setTimeout(() => {
      ctx.dispatch(new CloseToast(state.toastCount));
    }, 3000);

    const toast: ToastModel = {
      id: state.toastCount,
      message: message,
      type: type,
      timeoutId: timeoutId
    }
    ctx.patchState({
      toastCount: state.toastCount + 1,
      toasts: [...state.toasts, toast]
    });
  }

  @Action(CloseToast)
  closeToast(ctx: StateContext<ComponentStateModel>, { id }: CloseToast) {
    const state = ctx.getState();
    const toast = state.toasts.find(toast => toast.id === id);
    if (toast) {
      clearTimeout(toast.timeoutId);
      ctx.setState(
        patch<ComponentStateModel>({
          toasts: state.toasts.filter(toast => toast.id !== id)
        })
      );
    }
  }

  @Selector()
  static getFavoriteModal(state: ComponentStateModel) {
    return state.favoritModal;
  }

  @Selector()
  static getDeleteModal(state: ComponentStateModel) {
    return state.deleteModal;
  }

  @Selector()
  static getToasts(state: ComponentStateModel) {
    return state.toasts;
  }

}