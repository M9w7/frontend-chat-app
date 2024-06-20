import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast-error',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-error.component.html',
  styleUrls: ['./toast-error.component.css']
})
export class ToastErrorComponent {
  @Input() errorMessage: string = 'An error occurred';
  @Output() close = new EventEmitter<void>();
  showErrorToast: boolean = true; // Add showErrorToast property



  closeToast() {
    this.showErrorToast = false; // Method to manually close the toast
  }
}
