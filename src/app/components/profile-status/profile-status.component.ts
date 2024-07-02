import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile-status', // Custom HTML tag for this component
  standalone: true, // Indicates that this component can be used independently without being declared in a module
  imports: [FormsModule], // Import FormsModule for using ngModel
  templateUrl: './profile-status.component.html', // Path to the component's HTML template
  styleUrls: ['./profile-status.component.css'] // Path to the component's CSS styles
})
export class ProfileStatusComponent {
  @Input() status!: string; // Input property to receive the status from the parent component
  @Output() statusChange = new EventEmitter<string>(); // Output event emitter to notify parent component of status change

  // Method to handle changes in the status input field
  onStatusChange(newStatus: string) {
    this.statusChange.emit(newStatus); // Emit the new status to the parent component
  }
}
