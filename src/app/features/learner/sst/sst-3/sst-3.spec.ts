import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sst3 } from './sst-3';

describe('Sst3', () => {
  let component: Sst3;
  let fixture: ComponentFixture<Sst3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sst3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sst3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
