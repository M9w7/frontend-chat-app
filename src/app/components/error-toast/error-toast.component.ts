import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-error-toast',
  standalone: true,
  imports: [],
  templateUrl: './error-toast.component.html',
  styleUrl: './error-toast.component.css'
})

export class ErrorToastComponent implements OnInit {
  @Input() errorMessage: string | null = null;

  constructor() { }

  ngOnInit(): void { }

  hideToast() {
    this.errorMessage = null;
  }

  ngOnChanges() {
    console.log('Error Message:', this.errorMessage);
  }
}
