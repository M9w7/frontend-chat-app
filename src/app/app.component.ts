import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthButtonComponent } from './components/auth-button/auth-button.component';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AuthButtonComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';

  constructor(public auth: AuthService) {
    console.log('userInformation:', auth);
  }

  ngOnInit(): void {
    initFlowbite();
  }

  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

}
