import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cet4 } from './cet-4';

describe('Cet4', () => {
  let component: Cet4;
  let fixture: ComponentFixture<Cet4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cet4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cet4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
