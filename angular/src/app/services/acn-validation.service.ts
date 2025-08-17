import { Injectable } from '@angular/core';

interface ValidationResult {
  isValid: boolean;
  errorMessage: string;
}

@Injectable({
  providedIn: 'root',
})
export class AcnValidationService {
  validate(acn: string): ValidationResult {
    const result: ValidationResult = {
      isValid: false,
      errorMessage: '',
    };

    if (!acn) {
      result.errorMessage = 'ACN number is required';
      return result;
    }

    const cleanACN = acn.replace(/\s/g, '');

    if (!/^\d+$/.test(cleanACN)) {
      result.errorMessage = 'ACN must contain only digits';
      return result;
    }

    if (cleanACN.length !== 9) {
      result.errorMessage = 'ACN must be exactly 9 digits';
      return result;
    }

    if (this.isValidCheckDigit(cleanACN)) {
      result.isValid = true;
    } else {
      result.errorMessage = 'Invalid ACN - check digit verification failed';
    }

    return result;
  }

  private isValidCheckDigit(acn: string): boolean {
    const weights: number[] = [8, 7, 6, 5, 4, 3, 2, 1];
    const digits: number[] = acn.split('').map((digit: string) => parseInt(digit, 10));

    let sum: number = 0;
    for (let i = 0; i < 8; i++) {
      sum += digits[i] * weights[i];
    }

    const remainder: number = sum % 10;
    let calculatedCheckDigit: number = 0;

    if (remainder > 0) {
      calculatedCheckDigit = 10 - remainder;
    }

    return calculatedCheckDigit === digits[8];
  }
}
