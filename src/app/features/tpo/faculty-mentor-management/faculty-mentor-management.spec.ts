import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyMentorManagement } from './faculty-mentor-management';

describe('FacultyMentorManagement', () => {
  let component: FacultyMentorManagement;
  let fixture: ComponentFixture<FacultyMentorManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacultyMentorManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacultyMentorManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
