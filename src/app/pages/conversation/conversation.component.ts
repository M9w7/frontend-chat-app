import { Component } from '@angular/core';
import { MessageDocumentComponent } from 'src/app/components/message-document/message-document.component';
import { MessageImageGalleryComponent } from 'src/app/components/message-image-gallery/message-image-gallery.component';
import { MessageImageComponent } from 'src/app/components/message-image/message-image.component';
import { MessageTextComponent } from 'src/app/components/message-text/message-text.component';
import { MessageComponent } from 'src/app/components/message/message.component';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [MessageTextComponent, MessageImageComponent, MessageImageGalleryComponent, MessageDocumentComponent, MessageComponent],
  templateUrl: './conversation.component.html',
  styleUrl: './conversation.component.css'
})
export class ConversationComponent {

}
