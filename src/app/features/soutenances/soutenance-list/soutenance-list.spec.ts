import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoutenanceList } from './soutenance-list';

describe('SoutenanceList', () => {
  let component: SoutenanceList;
  let fixture: ComponentFixture<SoutenanceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoutenanceList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoutenanceList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
