import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanifierSoutenance } from './planifier-soutenance';

describe('PlanifierSoutenance', () => {
  let component: PlanifierSoutenance;
  let fixture: ComponentFixture<PlanifierSoutenance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanifierSoutenance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanifierSoutenance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
