import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewChatComponent } from './overview-chat.component';

describe('OverviewChatComponent', () => {
  let component: OverviewChatComponent;
  let fixture: ComponentFixture<OverviewChatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewChatComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OverviewChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
