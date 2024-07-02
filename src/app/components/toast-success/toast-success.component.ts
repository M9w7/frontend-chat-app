import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-toast-success', // Custom HTML tag for this component
  standalone: true, // Indicates that this component can be used independently without being declared in a module
  imports: [], // No additional modules are imported in this example
  templateUrl: './toast-success.component.html', // Path to the component's HTML template
  styleUrls: ['./toast-success.component.css'] // Path to the component's CSS styles
})
export class ToastSuccessComponent {
  @Input() successMessage: string = 'Success'; // Input property for the success message
  @Output() close = new EventEmitter<void>(); // Output event emitter for closing the toast
  showSuccessToast: boolean = true; // Property to control the visibility of the toast

  // Method to manually close the toast
  closeToast() {
    this.showSuccessToast = false;
    this.close.emit(); // Emit the close event
  }
}
