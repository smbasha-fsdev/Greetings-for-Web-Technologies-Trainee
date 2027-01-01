import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FloatingDecorations } from './floating-decorations';

describe('FloatingDecorations', () => {
  let component: FloatingDecorations;
  let fixture: ComponentFixture<FloatingDecorations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FloatingDecorations],
    }).compileComponents();

    fixture = TestBed.createComponent(FloatingDecorations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
