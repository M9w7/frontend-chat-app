import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoritModalComponent } from './favorite-modal.component';

describe('FavoritModalComponent', () => {
  let component: FavoritModalComponent;
  let fixture: ComponentFixture<FavoritModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoritModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FavoritModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
