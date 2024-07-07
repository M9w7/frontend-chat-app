import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-toast-error', // Custom HTML tag for this component
  standalone: true, // Indicates that this component can be used independently without being declared in a module
  imports: [CommonModule], // Import CommonModule for common directives like *ngIf
  templateUrl: './toast-error.component.html', // Path to the component's HTML template
  styleUrls: ['./toast-error.component.css'] // Path to the component's CSS styles
})
export class ToastErrorComponent {
  @Input() errorMessage: string = 'An error occurred'; // Input property for the error message
  @Output() close = new EventEmitter<void>(); // Output event emitter for closing the toast
  showErrorToast: boolean = true; // Property to control the visibility of the toast

  // Method to manually close the toast
  closeToast() {
    this.showErrorToast = false;
    this.close.emit(); // Emit the close event
  }
}
