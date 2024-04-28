import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartConversationSearchComponent } from './start-conversation-search.component';

describe('StartConversationSearchComponent', () => {
  let component: StartConversationSearchComponent;
  let fixture: ComponentFixture<StartConversationSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartConversationSearchComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StartConversationSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
