import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewNoChatComponent } from './overview-no-chat.component';

describe('OverviewNoChatComponent', () => {
  let component: OverviewNoChatComponent;
  let fixture: ComponentFixture<OverviewNoChatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewNoChatComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OverviewNoChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
