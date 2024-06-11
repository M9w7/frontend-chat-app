import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-profile-status',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile-status.component.html',
  styleUrls: ['./profile-status.component.css'] 
})
export class ProfileStatusComponent {
  @Input() status!: string;
  @Output() statusChange = new EventEmitter<string>();

  onStatusChange(newStatus: string) {
    this.statusChange.emit(newStatus);
  }
}