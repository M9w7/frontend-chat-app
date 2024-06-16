import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageStartConversationComponent } from './message-start-conversation.component';

describe('MessageStartConversationComponent', () => {
  let component: MessageStartConversationComponent;
  let fixture: ComponentFixture<MessageStartConversationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageStartConversationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MessageStartConversationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
