import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewNoFriendsComponent } from './overview-no-friends.component';

describe('OverviewNoFriendsComponent', () => {
  let component: OverviewNoFriendsComponent;
  let fixture: ComponentFixture<OverviewNoFriendsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewNoFriendsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OverviewNoFriendsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
