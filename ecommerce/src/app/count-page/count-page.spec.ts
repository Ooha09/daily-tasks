import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CountPage } from './count-page';

describe('CountPage', () => {
  let component: CountPage;
  let fixture: ComponentFixture<CountPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CountPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
