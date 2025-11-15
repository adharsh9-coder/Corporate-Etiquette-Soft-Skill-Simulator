import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sst1 } from './sst-1';

describe('Sst1', () => {
  let component: Sst1;
  let fixture: ComponentFixture<Sst1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sst1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sst1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
