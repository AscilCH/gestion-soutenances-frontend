import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEnseignant } from './edit-enseignant';

describe('EditEnseignant', () => {
  let component: EditEnseignant;
  let fixture: ComponentFixture<EditEnseignant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEnseignant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEnseignant);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
