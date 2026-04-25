import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jurys } from './jurys';

describe('Jurys', () => {
  let component: Jurys;
  let fixture: ComponentFixture<Jurys>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jurys]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jurys);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
