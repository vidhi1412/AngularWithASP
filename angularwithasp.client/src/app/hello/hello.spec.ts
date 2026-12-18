import { TestBed } from '@angular/core/testing';
import { Hello } from './hello';

describe('Hello', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hello],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Hello);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
