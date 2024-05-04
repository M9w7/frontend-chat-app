import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-message-image-gallery',
  standalone: true,
  imports: [],
  templateUrl: './message-image-gallery.component.html',
  styleUrl: './message-image-gallery.component.css'
})
export class MessageImageGalleryComponent {
  @Input() ImageUrls: string[] = [];
  public imageUrls: string[] = [];

  constructor() {
  }

  ngOnInit() {
    this.imageUrls = this.ImageUrls;
  }
}
