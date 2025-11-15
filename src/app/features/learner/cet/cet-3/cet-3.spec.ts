import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cet3 } from './cet-3';

describe('Cet3', () => {
  let component: Cet3;
  let fixture: ComponentFixture<Cet3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cet3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cet3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
