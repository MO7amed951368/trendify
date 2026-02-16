import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servy } from './servy';

describe('Servy', () => {
  let component: Servy;
  let fixture: ComponentFixture<Servy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Servy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Servy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
