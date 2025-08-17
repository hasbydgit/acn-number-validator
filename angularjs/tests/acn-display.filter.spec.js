// AngularJS Filter Unit Tests
describe('acnDisplayFilter', function() {
    var acnDisplayFilter;
    
    // Load the module
    beforeEach(module('acnValidatorApp'));
    
    // Inject the filter
    beforeEach(inject(function(_acnDisplayFilter_) {
        acnDisplayFilter = _acnDisplayFilter_;
    }));
    
    describe('formatting ACN numbers', function() {
        
        it('should format valid 9-digit ACN with spaces', function() {
            var result = acnDisplayFilter('123456780');
            
            expect(result).toBe('123 456 780');
        });
        
        it('should return empty string for empty input', function() {
            var result = acnDisplayFilter('');
            
            expect(result).toBe('');
        });
        
        it('should return empty string for null input', function() {
            var result = acnDisplayFilter(null);
            
            expect(result).toBe('');
        });
        
        it('should return empty string for undefined input', function() {
            var result = acnDisplayFilter(undefined);
            
            expect(result).toBe('');
        });
        
        it('should return unformatted string for non-9-digit input', function() {
            var result = acnDisplayFilter('12345678'); // 8 digits
            
            expect(result).toBe('12345678');
        });
        
        it('should return unformatted string for input with letters', function() {
            var result = acnDisplayFilter('abc123def');
            
            expect(result).toBe('abc123def');
        });
        
        it('should return unformatted string for too long input', function() {
            var result = acnDisplayFilter('1234567890'); // 10 digits
            
            expect(result).toBe('1234567890');
        });
        
        it('should handle numeric input as string', function() {
            var result = acnDisplayFilter('987654321');
            
            expect(result).toBe('987 654 321');
        });
        
        it('should format ACN starting with zeros', function() {
            var result = acnDisplayFilter('012345678');
            
            expect(result).toBe('012 345 678');
        });
    });
});