import { Component, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { Store } from '@ngxs/store';
import { UserActions } from './states/user/user.actions';
import { SocketActions } from './states/socket/socket.actions';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  private destroy$: Subject<boolean> = new Subject<boolean>();
  
  constructor(private store: Store, public auth: AuthService,  @Inject(DOCUMENT) public document: Document) {
  }

  ngOnInit(): void {
    // Initialize Flowbite dependency
    initFlowbite();

    // When App is started or opened first time, fetch all necessary information
    this.store.dispatch(new SocketActions.Connect)
    this.store.dispatch(new UserActions.FetchMyUser());
    this.store.dispatch(new UserActions.FetchMyFriends());

}

  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

  ngOnDestory(): void {
		// When the Application is no longer used, desubscribe from the state
		this.destroy$.next(true);
		this.destroy$.unsubscribe();
    this.store.dispatch(new SocketActions.Disconnected)
	}

  


}
