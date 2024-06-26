import { Component } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { ComponentState, ToastModel } from 'src/app/states/component/component.state';
import { ToastErrorComponent } from '../toast-error/toast-error.component';
import { ToastSuccessComponent } from '../toast-success/toast-success.component';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-toast-list',
  standalone: true,
  imports: [ToastErrorComponent, ToastSuccessComponent, AsyncPipe],
  templateUrl: './toast-list.component.html',
  styleUrl: './toast-list.component.css'
})
export class ToastListComponent {

  public showToast: boolean = true

  constructor(private store: Store) { }

  @Select(ComponentState.getToasts) toasts$!: Observable<ToastModel[]>;

  ngOnInit() {
    this.toasts$.subscribe(toasts => {
      // console.log('Toasts:', toasts);
    });
  }

}
