import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageImageGalleryComponent } from './message-image-gallery.component';

describe('MessageImageGalleryComponent', () => {
  let component: MessageImageGalleryComponent;
  let fixture: ComponentFixture<MessageImageGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageImageGalleryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MessageImageGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
