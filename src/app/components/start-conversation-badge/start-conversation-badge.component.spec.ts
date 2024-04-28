import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartConversationBadgeComponent } from './start-conversation-badge.component';

describe('StartConversationBadgeComponent', () => {
  let component: StartConversationBadgeComponent;
  let fixture: ComponentFixture<StartConversationBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartConversationBadgeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StartConversationBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
