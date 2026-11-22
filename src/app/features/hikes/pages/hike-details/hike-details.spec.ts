import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HikeDetails } from './hike-details';

describe('HikeDetails', () => {
  let component: HikeDetails;
  let fixture: ComponentFixture<HikeDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HikeDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(HikeDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
