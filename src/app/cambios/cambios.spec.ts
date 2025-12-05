import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cambios } from './cambios';

describe('Cambios', () => {
  let component: Cambios;
  let fixture: ComponentFixture<Cambios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cambios]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cambios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
