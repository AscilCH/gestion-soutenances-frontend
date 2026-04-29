import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierSoutenance } from './modifier-soutenance';

describe('ModifierSoutenance', () => {
  let component: ModifierSoutenance;
  let fixture: ComponentFixture<ModifierSoutenance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifierSoutenance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifierSoutenance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
