import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cet2 } from './cet-2';

describe('Cet2', () => {
  let component: Cet2;
  let fixture: ComponentFixture<Cet2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cet2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cet2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
