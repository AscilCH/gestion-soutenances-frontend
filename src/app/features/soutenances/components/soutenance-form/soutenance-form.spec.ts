import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoutenanceForm } from './soutenance-form';

describe('SoutenanceForm', () => {
  let component: SoutenanceForm;
  let fixture: ComponentFixture<SoutenanceForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoutenanceForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoutenanceForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
