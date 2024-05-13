import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewFavoriteListComponent } from './overview-favorite-list.component';

describe('OverviewFavoriteListComponent', () => {
  let component: OverviewFavoriteListComponent;
  let fixture: ComponentFixture<OverviewFavoriteListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewFavoriteListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OverviewFavoriteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
