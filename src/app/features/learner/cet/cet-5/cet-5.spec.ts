import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cet5 } from './cet-5';

describe('Cet5', () => {
  let component: Cet5;
  let fixture: ComponentFixture<Cet5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cet5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cet5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
