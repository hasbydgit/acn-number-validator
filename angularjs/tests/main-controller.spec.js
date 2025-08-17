describe('MainController', function() {
    var controller, mockValidationService;
    
    mockValidationService = {
        validate: jasmine.createSpy('validate')
    };
    
    beforeEach(module('acnValidatorApp'));
    
    beforeEach(module(function($provide) {
        $provide.value('ACNValidationService', mockValidationService);
    }));
    
    beforeEach(inject(function($controller) {
        controller = $controller('MainController');
        mockValidationService.validate.calls.reset();
    }));
    
    it('should create the controller', function() {
        expect(controller).toBeDefined();
    });
    
    it('should validate a correct ACN', function() {
        controller.acnNumber = '123456780';
        mockValidationService.validate.and.returnValue({
            isValid: true,
            errorMessage: ''
        });
        
        controller.validateACN();
        
        expect(controller.isValid).toBe(true);
        expect(controller.showResult).toBe(true);
    });
    
    it('should show error for invalid ACN', function() {
        controller.acnNumber = '123456789';
        mockValidationService.validate.and.returnValue({
            isValid: false,
            errorMessage: 'Invalid ACN'
        });
        
        controller.validateACN();
        
        expect(controller.isValid).toBe(false);
        expect(controller.hasError).toBe(true);
    });
    
    it('should clear errors when input changes', function() {
        controller.hasError = true;
        controller.showResult = true;
        
        controller.onInputChange();
        
        expect(controller.hasError).toBe(false);
        expect(controller.showResult).toBe(false);
    });
});