import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversalBackbuttonComponent } from './universal-backbutton.component';

describe('UniversalBackbuttonComponent', () => {
  let component: UniversalBackbuttonComponent;
  let fixture: ComponentFixture<UniversalBackbuttonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UniversalBackbuttonComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UniversalBackbuttonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
