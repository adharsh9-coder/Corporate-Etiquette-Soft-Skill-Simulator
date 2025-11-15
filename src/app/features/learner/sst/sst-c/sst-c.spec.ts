import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SstC } from './sst-c';

describe('SstC', () => {
  let component: SstC;
  let fixture: ComponentFixture<SstC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SstC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SstC);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
