import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentRepository } from './assignment-repository';

describe('AssignmentRepository', () => {
  let component: AssignmentRepository;
  let fixture: ComponentFixture<AssignmentRepository>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignmentRepository]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentRepository);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
