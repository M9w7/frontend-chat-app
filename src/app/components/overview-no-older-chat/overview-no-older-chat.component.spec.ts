import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewNoOlderChatComponent } from './overview-no-older-chat.component';

describe('OverviewNoOlderChatComponent', () => {
  let component: OverviewNoOlderChatComponent;
  let fixture: ComponentFixture<OverviewNoOlderChatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewNoOlderChatComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OverviewNoOlderChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
