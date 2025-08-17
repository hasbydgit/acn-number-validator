import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { App } from './app';
import { AcnValidationService } from './services/acn-validation.service';
import { AcnDisplayPipe } from './pipes/acn-display.pipe';
import { AcnInputDirective } from './directives/acn-input.directive';

describe('App Component', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let mockValidationService: jasmine.SpyObj<AcnValidationService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('AcnValidationService', ['validate']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, App, AcnDisplayPipe, AcnInputDirective],
      providers: [{ provide: AcnValidationService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    mockValidationService = TestBed.inject(
      AcnValidationService
    ) as jasmine.SpyObj<AcnValidationService>;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should validate a correct ACN', () => {
    component.acnNumber = '123456780';
    mockValidationService.validate.and.returnValue({
      isValid: true,
      errorMessage: '',
    });

    component.validateACN();

    expect(component.isValid).toBe(true);
    expect(component.showResult).toBe(true);
  });

  it('should show error for invalid ACN', () => {
    component.acnNumber = '123456789';
    mockValidationService.validate.and.returnValue({
      isValid: false,
      errorMessage: 'Invalid ACN',
    });

    component.validateACN();

    expect(component.isValid).toBe(false);
    expect(component.hasError).toBe(true);
  });

  it('should clear errors when input changes', () => {
    component.hasError = true;
    component.showResult = true;

    component.onInputChange();

    expect(component.hasError).toBe(false);
    expect(component.showResult).toBe(false);
  });
});
