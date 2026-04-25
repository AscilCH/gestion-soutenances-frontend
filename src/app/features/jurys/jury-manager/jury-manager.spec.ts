import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuryManager } from './jury-manager';

describe('JuryManager', () => {
  let component: JuryManager;
  let fixture: ComponentFixture<JuryManager>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuryManager]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JuryManager);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
