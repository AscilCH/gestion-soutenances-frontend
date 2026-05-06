import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEtudiant } from './edit-etudiant';

describe('EditEtudiant', () => {
  let component: EditEtudiant;
  let fixture: ComponentFixture<EditEtudiant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEtudiant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEtudiant);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
