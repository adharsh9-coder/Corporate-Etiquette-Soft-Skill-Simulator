import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CetC } from './cet-c';

describe('CetC', () => {
  let component: CetC;
  let fixture: ComponentFixture<CetC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CetC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CetC);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
