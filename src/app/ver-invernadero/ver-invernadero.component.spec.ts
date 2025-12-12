import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerInvernaderoComponent } from './ver-invernadero.component';

describe('VerInvernaderoComponent', () => {
  let component: VerInvernaderoComponent;
  let fixture: ComponentFixture<VerInvernaderoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerInvernaderoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerInvernaderoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
