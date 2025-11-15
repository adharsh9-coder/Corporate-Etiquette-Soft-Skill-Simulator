import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnerManagement } from './learner-management';

describe('LearnerManagement', () => {
  let component: LearnerManagement;
  let fixture: ComponentFixture<LearnerManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnerManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
