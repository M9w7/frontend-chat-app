import { Injectable } from '@angular/core';
import { State, Action, StateContext } from '@ngxs/store';
import { MessageAction } from './message.actions';

export class MessageStateModel {
  public items: string[];
}

const defaults = {
  items: []
};

@State<MessageStateModel>({
  name: 'message',
  defaults
})
@Injectable()
export class MessageState {
  @Action(MessageAction)
  add({ getState, setState }: StateContext<MessageStateModel>, { payload }: MessageAction) {
    const state = getState();
    setState({ items: [ ...state.items, payload ] });
  }
}
