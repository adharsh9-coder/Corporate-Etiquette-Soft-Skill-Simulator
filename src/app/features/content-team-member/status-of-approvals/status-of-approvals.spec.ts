import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusOfApprovals } from './status-of-approvals';

describe('StatusOfApprovals', () => {
  let component: StatusOfApprovals;
  let fixture: ComponentFixture<StatusOfApprovals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusOfApprovals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatusOfApprovals);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
