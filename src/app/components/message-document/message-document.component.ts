import { Component } from '@angular/core';

@Component({
  selector: 'app-message-document',
  standalone: true,
  imports: [],
  templateUrl: './message-document.component.html',
  styleUrl: './message-document.component.css'
})
export class MessageDocumentComponent {

  logButtonClick(): void {
    console.log('Button clicked');
  } 

}
