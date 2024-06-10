import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-profile-status',
  templateUrl: './profile-status.component.html',
  styleUrls: ['./profile-status.component.css'] 
})
export class ProfileStatusComponent {
  @Input() status!: string;
  @Output() statusChange = new EventEmitter<string>();

  onStatusChange(event: any) {
    this.status = event.target.value;
    this.statusChange.emit(this.status);
  }
}
