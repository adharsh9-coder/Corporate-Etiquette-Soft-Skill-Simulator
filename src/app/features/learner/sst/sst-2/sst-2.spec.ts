import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sst2 } from './sst-2';

describe('Sst2', () => {
  let component: Sst2;
  let fixture: ComponentFixture<Sst2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sst2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sst2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
