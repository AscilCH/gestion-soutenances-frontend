import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaisirNotes } from './saisir-notes';

describe('SaisirNotes', () => {
  let component: SaisirNotes;
  let fixture: ComponentFixture<SaisirNotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaisirNotes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaisirNotes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
