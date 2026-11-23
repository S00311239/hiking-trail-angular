import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HikeForm } from './hike-form';

describe('HikeForm', () => {
  let component: HikeForm;
  let fixture: ComponentFixture<HikeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HikeForm],
    }).compileComponents();

    fixture = TestBed.createComponent(HikeForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
