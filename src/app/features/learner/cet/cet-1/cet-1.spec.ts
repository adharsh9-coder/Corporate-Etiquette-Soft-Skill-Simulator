import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cet1 } from './cet-1';

describe('Cet1', () => {
  let component: Cet1;
  let fixture: ComponentFixture<Cet1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cet1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cet1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
