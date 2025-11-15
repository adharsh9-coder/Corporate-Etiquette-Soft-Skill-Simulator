import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiSuggestedCourses } from './ai-suggested-courses';

describe('AiSuggestedCourses', () => {
  let component: AiSuggestedCourses;
  let fixture: ComponentFixture<AiSuggestedCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiSuggestedCourses]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiSuggestedCourses);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
