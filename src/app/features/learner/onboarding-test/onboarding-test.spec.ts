import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnboardingTest } from './onboarding-test';

describe('OnboardingTest', () => {
  let component: OnboardingTest;
  let fixture: ComponentFixture<OnboardingTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnboardingTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnboardingTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
