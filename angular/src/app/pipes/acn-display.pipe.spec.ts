import { AcnDisplayPipe } from './acn-display.pipe';

describe('AcnDisplayPipe', () => {
  let pipe: AcnDisplayPipe;

  beforeEach(() => {
    pipe = new AcnDisplayPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  describe('transform method', () => {
    
    it('should format valid 9-digit ACN with spaces', () => {
      const result = pipe.transform('123456780');
      
      expect(result).toBe('123 456 780');
    });

    it('should return empty string for empty input', () => {
      const result = pipe.transform('');
      
      expect(result).toBe('');
    });

    it('should return empty string for null input', () => {
      const result = pipe.transform(null as any);
      
      expect(result).toBe('');
    });

    it('should return empty string for undefined input', () => {
      const result = pipe.transform(undefined as any);
      
      expect(result).toBe('');
    });

    it('should return unformatted string for non-9-digit input', () => {
      const result = pipe.transform('12345678'); // 8 digits
      
      expect(result).toBe('12345678');
    });

    it('should return unformatted string for input with letters', () => {
      const result = pipe.transform('abc123def');
      
      expect(result).toBe('abc123def');
    });

    it('should return unformatted string for too long input', () => {
      const result = pipe.transform('1234567890'); // 10 digits
      
      expect(result).toBe('1234567890');
    });

    it('should format ACN starting with zeros', () => {
      const result = pipe.transform('012345678');
      
      expect(result).toBe('012 345 678');
    });

    it('should format ACN ending with zeros', () => {
      const result = pipe.transform('123456000');
      
      expect(result).toBe('123 456 000');
    });

    it('should format ACN with all zeros', () => {
      const result = pipe.transform('000000000');
      
      expect(result).toBe('000 000 000');
    });

    it('should handle mixed alphanumeric input', () => {
      const result = pipe.transform('12a34b678');
      
      expect(result).toBe('12a34b678'); // Should return unformatted due to non-numeric chars
    });

    it('should handle input with spaces already present', () => {
      const result = pipe.transform('123 456');
      
      expect(result).toBe('123 456'); // Should return unformatted due to wrong length
    });

    it('should handle input with special characters', () => {
      const result = pipe.transform('123-456-78');
      
      expect(result).toBe('123-456-78'); // Should return unformatted due to special chars
    });
  });

  describe('regex validation', () => {
    
    it('should correctly validate 9-digit pattern', () => {
      // Test the regex pattern used in the pipe
      const pattern = /^\d{9}$/;
      
      expect(pattern.test('123456789')).toBe(true);
      expect(pattern.test('000000000')).toBe(true);
      expect(pattern.test('12345678')).toBe(false); // 8 digits
      expect(pattern.test('1234567890')).toBe(false); // 10 digits
      expect(pattern.test('12345678a')).toBe(false); // contains letter
      expect(pattern.test('123 456 789')).toBe(false); // contains spaces
    });
  });

  describe('string manipulation', () => {
    
    it('should correctly split and format 9-digit string', () => {
      const input = '987654321';
      const result = pipe.transform(input);
      
      // Check each part
      expect(result.substring(0, 3)).toBe('987');
      expect(result.substring(4, 7)).toBe('654');
      expect(result.substring(8, 11)).toBe('321');
      expect(result.charAt(3)).toBe(' ');
      expect(result.charAt(7)).toBe(' ');
    });

    it('should maintain leading zeros in formatting', () => {
      const input = '001234567';
      const result = pipe.transform(input);
      
      expect(result).toBe('001 234 567');
      expect(result.startsWith('001')).toBe(true);
    });
  });
});