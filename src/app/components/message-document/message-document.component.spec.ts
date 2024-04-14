import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageDocumentComponent } from './message-document.component';

describe('MessageDocumentComponent', () => {
  let component: MessageDocumentComponent;
  let fixture: ComponentFixture<MessageDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageDocumentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MessageDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
