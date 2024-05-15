import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestByTimComponent } from './test-by-tim.component';

describe('TestByTimComponent', () => {
  let component: TestByTimComponent;
  let fixture: ComponentFixture<TestByTimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestByTimComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TestByTimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
