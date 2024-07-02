import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-badge', // Custom HTML tag for this component
  standalone: true, // Indicates that this component can be used independently without being declared in a module
  imports: [], // List of modules to import, empty as there are no additional modules needed
  templateUrl: './profile-badge.component.html', // Path to the component's HTML template
  styleUrl: './profile-badge.component.css' // Path to the component's CSS styles
})
export class ProfileBadgeComponent {
  // This component currently has no properties or methods
}
