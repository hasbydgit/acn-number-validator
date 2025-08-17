import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AcnValidationService } from './services/acn-validation.service';
import { AcnDisplayPipe } from './pipes/acn-display.pipe';
import { AcnInputDirective } from './directives/acn-input.directive';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, AcnDisplayPipe, AcnInputDirective],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  acnNumber: string = '';
  isValid: boolean = false;
  hasError: boolean = false;
  errorMessage: string = '';
  showResult: boolean = false;

  constructor(private acnValidationService: AcnValidationService) {}

  validateACN(): void {
    if (!this.acnNumber) {
      this.hasError = true;
      this.errorMessage = 'Please enter an ACN number';
      this.showResult = false;
      return;
    }

    const result = this.acnValidationService.validate(this.acnNumber);

    this.isValid = result.isValid;
    this.hasError = !result.isValid;
    this.errorMessage = result.errorMessage;
    this.showResult = true;
  }

  onInputChange(): void {
    if (this.showResult) {
      this.showResult = false;
    }
    this.hasError = false;
    this.errorMessage = '';
  }
}
