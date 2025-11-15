import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScenarioLibrary } from './scenario-library';

describe('ScenarioLibrary', () => {
  let component: ScenarioLibrary;
  let fixture: ComponentFixture<ScenarioLibrary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScenarioLibrary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScenarioLibrary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
