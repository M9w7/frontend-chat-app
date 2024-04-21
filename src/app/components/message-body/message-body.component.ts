import { Component, Input, OnInit } from '@angular/core';
import { MessageImageComponent } from '../message-image/message-image.component';

@Component({
  selector: 'app-message-body',
  standalone: true,
  imports: [MessageImageComponent],
  templateUrl: './message-body.component.html',
  styleUrl: './message-body.component.css'
})
export class MessageBodyComponent implements OnInit {
  @Input() body: string = '';
  @Input() alignLeft!: boolean;
  // @Input() type!: "text" | "image";
  @Input() type!: any;

  public content: string | undefined;
  public left: boolean | undefined;
  // public messageType!: "text" | "image";
  public messageType!: any

  constructor() { }

  ngOnInit() {
    this.content = this.body;
    this.left = this.alignLeft;
    this.messageType = this.type;
    console.log("left",this.left);
    console.log("align",this.alignLeft);
    console.log("type",this.messageType);
  }
}
