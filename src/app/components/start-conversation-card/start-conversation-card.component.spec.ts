import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartConversationCardComponent } from './start-conversation-card.component';

describe('StartConversationCardComponent', () => {
  let component: StartConversationCardComponent;
  let fixture: ComponentFixture<StartConversationCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartConversationCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StartConversationCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
