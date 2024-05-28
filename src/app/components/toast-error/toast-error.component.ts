import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-toast-error',
  standalone: true,
  imports: [],
  templateUrl: './toast-error.component.html',
  styleUrl: './toast-error.component.css'
})
export class ToastErrorComponent {
  @Input() errorMessage: string = 'An error occurred';
}



