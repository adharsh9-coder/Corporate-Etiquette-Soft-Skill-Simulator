import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiFinalAssessment } from './ai-final-assessment';

describe('AiFinalAssessment', () => {
  let component: AiFinalAssessment;
  let fixture: ComponentFixture<AiFinalAssessment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiFinalAssessment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiFinalAssessment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
