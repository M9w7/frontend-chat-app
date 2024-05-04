import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-message-image',
  standalone: true,
  imports: [],
  templateUrl: './message-image.component.html',
  styleUrl: './message-image.component.css'
})
export class MessageImageComponent {
  @Input() ImageUrls: string[] = [];
  public imageUrls: string = "";

  ngOnInit() {
    this.imageUrls = this.ImageUrls[0];
  }
}
