import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-toast-success',
  standalone: true,
  imports: [],
  templateUrl: './toast-success.component.html',
  styleUrl: './toast-success.component.css'
})
export class ToastSuccessComponent {
  @Input() successMessage: string = 'Success';
  @Output() close = new EventEmitter<void>();
  showSuccessToast: boolean = true; // Add showSuccessToast property


  closeToast() {
    this.showSuccessToast = false; // Method to manually close the toast
  }
}
