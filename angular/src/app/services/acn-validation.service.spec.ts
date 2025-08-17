import { TestBed } from '@angular/core/testing';
import { AcnValidationService } from './acn-validation.service';

describe('AcnValidationService', () => {
  let service: AcnValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcnValidationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('validate method', () => {
    it('should return error for empty ACN', () => {
      const result = service.validate('');

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('ACN number is required');
    });

    it('should return error for null ACN', () => {
      const result = service.validate(null as any);

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('ACN number is required');
    });

    it('should return error for undefined ACN', () => {
      const result = service.validate(undefined as any);

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('ACN number is required');
    });

    it('should return error for non-numeric ACN', () => {
      const result = service.validate('abc123def');

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('ACN must contain only digits');
    });

    it('should return error for ACN with wrong length (too short)', () => {
      const result = service.validate('12345678');

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('ACN must be exactly 9 digits');
    });

    it('should return error for ACN too long', () => {
      const result = service.validate('1234567890');

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('ACN must be exactly 9 digits');
    });

    it('should validate correct ACN with modulo 10', () => {
      const result = service.validate('123456780');

      expect(result.isValid).toBe(true);
      expect(result.errorMessage).toBe('');
    });

    it('should return error for invalid check digit', () => {
      const result = service.validate('123456789');

      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toBe('Invalid ACN - check digit verification failed');
    });

    it('should handle ACN with spaces by removing them', () => {
      const result = service.validate('123 456 780');

      expect(result.isValid).toBe(true);
      expect(result.errorMessage).toBe('');
    });

    it('should handle ACN with mixed spaces and tabs', () => {
      const result = service.validate('123\t456 780');

      expect(result.isValid).toBe(true);
      expect(result.errorMessage).toBe('');
    });
  });

  describe('isValidCheckDigit method', () => {
    it('should correctly validate check digit for remainder 0', () => {
      const isValid = (service as any).isValidCheckDigit('123456780');
      expect(isValid).toBe(true);
    });

    it('should correctly validate check digit for remainder > 0', () => {
      const isValid = (service as any).isValidCheckDigit('987654322');
      expect(isValid).toBe(true);
    });

    it('should return false for wrong check digit', () => {
      const isValid = (service as any).isValidCheckDigit('123456789');
      expect(isValid).toBe(false);
    });

    it('should handle edge case ACN', () => {
      const isValid = (service as any).isValidCheckDigit('000000000');
      expect(isValid).toBe(true);
    });
  });
});
