import { Component, Input } from '@angular/core';



@Component({
  selector: 'app-profile-status',
  standalone: true,
  imports: [],
  templateUrl: './profile-status.component.html',
  styleUrls: ['./profile-status.component.css'] 
})
export class ProfileStatusComponent {
  @Input() status!: string; 
}
