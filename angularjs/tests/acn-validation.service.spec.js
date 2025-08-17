// AngularJS Service Unit Tests
describe('ACNValidationService', function() {
    var ACNValidationService;
    
    // Load the module before each test
    beforeEach(module('acnValidatorApp'));
    
    // Inject the service
    beforeEach(inject(function(_ACNValidationService_) {
        ACNValidationService = _ACNValidationService_;
    }));
    
    describe('validate method', function() {
        
        it('should return error for empty ACN', function() {
            var result = ACNValidationService.validate('');
            
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('ACN number is required');
        });
        
        it('should return error for null ACN', function() {
            var result = ACNValidationService.validate(null);
            
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('ACN number is required');
        });
        
        it('should return error for non-numeric ACN', function() {
            var result = ACNValidationService.validate('abc123def');
            
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('ACN must contain only digits');
        });
        
        it('should return error for ACN with wrong length', function() {
            var result = ACNValidationService.validate('12345678'); // 8 digits
            
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('ACN must be exactly 9 digits');
        });
        
        it('should return error for ACN too long', function() {
            var result = ACNValidationService.validate('1234567890'); // 10 digits
            
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('ACN must be exactly 9 digits');
        });
        
        it('should validate correct ACN with modulo 10', function() {
            var result = ACNValidationService.validate('123456780'); // Valid with modulo 10
            
            expect(result.isValid).toBe(true);
            expect(result.errorMessage).toBe('');
        });
        
        it('should return error for invalid check digit', function() {
            var result = ACNValidationService.validate('123456789'); // Invalid check digit
            
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('Invalid ACN - check digit verification failed');
        });
        
        it('should handle ACN with spaces', function() {
            var result = ACNValidationService.validate('123 456 780'); // Valid with spaces
            
            expect(result.isValid).toBe(true);
            expect(result.errorMessage).toBe('');
        });
    });
    
    describe('isValidCheckDigit method', function() {
        
        it('should correctly validate check digit for remainder 0', function() {
            // This test checks the modulo 10 algorithm
            var isValid = ACNValidationService.isValidCheckDigit('123456780');
            expect(isValid).toBe(true);
        });
        
        it('should correctly validate check digit for remainder > 0', function() {
            // Create a test case where remainder > 0
            var isValid = ACNValidationService.isValidCheckDigit('987654322');
            expect(isValid).toBe(true);
        });
        
        it('should return false for wrong check digit', function() {
            var isValid = ACNValidationService.isValidCheckDigit('123456789');
            expect(isValid).toBe(false);
        });
    });
});