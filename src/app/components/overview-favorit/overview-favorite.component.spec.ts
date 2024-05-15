import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewFavoritComponent } from './overview-favorite.component';

describe('OverviewFavoritComponent', () => {
  let component: OverviewFavoritComponent;
  let fixture: ComponentFixture<OverviewFavoritComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewFavoritComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OverviewFavoritComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
