import { Component } from '@angular/core';
import { Output } from '@angular/core';
import { Input } from '@angular/core';
import { EventEmitter } from '@angular/core';



@Component({
  selector: 'app-profile-button',
  standalone: true,
  imports: [],
  templateUrl: './profile-button.component.html',
  styleUrl: './profile-button.component.css'
})
export class ProfileButtonComponent {
  @Input() buttonText: string = 'Button Text';
  public buttonContent: string = 'place holder'
  @Input() color: string = 'primary'; // Default button color
  @Input() disabled: boolean = false; // Default button state

  @Output() buttonClick = new EventEmitter<void>(); // Event emitter for click action

  ngOnInit(): void{
    this.buttonContent = this.buttonText
  }
}



