// AngularJS Directive Unit Tests
describe('acnFormatter directive', function() {
    var $compile, $scope, element, input;
    
    // Load the module
    beforeEach(module('acnValidatorApp'));
    
    // Inject dependencies
    beforeEach(inject(function(_$compile_, $rootScope) {
        $compile = _$compile_;
        $scope = $rootScope.$new();
        
        // Create a form with the directive
        var template = '<form name="testForm">' +
                      '<input type="text" name="acnInput" ng-model="acnNumber" acn-formatter />' +
                      '</form>';
        
        element = $compile(template)($scope);
        $scope.$digest();
        
        input = element.find('input');
    }));
    
    describe('input validation', function() {
        
        it('should allow numeric characters', function() {
            // Simulate keypress event for number
            var event = jQuery.Event('keypress');
            event.which = 49; // Character '1'
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(false);
        });
        
        it('should prevent non-numeric characters', function() {
            // Simulate keypress event for letter
            var event = jQuery.Event('keypress');
            event.which = 65; // Character 'A'
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(true);
        });
        
        it('should allow backspace key', function() {
            // Simulate keypress event for backspace
            var event = jQuery.Event('keypress');
            event.which = 8; // Backspace
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(false);
        });
        
        it('should allow special control keys', function() {
            // Simulate keypress event for null character (control key)
            var event = jQuery.Event('keypress');
            event.which = 0; // Control key
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(false);
        });
        
        it('should prevent special characters', function() {
            // Simulate keypress event for special character
            var event = jQuery.Event('keypress');
            event.which = 35; // Character '#'
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(true);
        });
        
        it('should prevent spaces', function() {
            // Simulate keypress event for space
            var event = jQuery.Event('keypress');
            event.which = 32; // Space character
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(true);
        });
    });
    
    describe('maxlength enforcement', function() {
        
        it('should prevent input beyond 9 characters', function() {
            // Set input value to 9 characters
            input.val('123456789');
            $scope.acnNumber = '123456789';
            $scope.$digest();
            
            // Try to add another character
            var event = jQuery.Event('keypress');
            event.which = 48; // Character '0'
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(true);
        });
        
        it('should allow input when under 9 characters', function() {
            // Set input value to 8 characters
            input.val('12345678');
            $scope.acnNumber = '12345678';
            $scope.$digest();
            
            // Try to add another character
            var event = jQuery.Event('keypress');
            event.which = 57; // Character '9'
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(false);
        });
        
        it('should allow backspace even when at max length', function() {
            // Set input value to 9 characters
            input.val('123456789');
            $scope.acnNumber = '123456789';
            $scope.$digest();
            
            // Try backspace
            var event = jQuery.Event('keypress');
            event.which = 8; // Backspace
            
            input.trigger(event);
            
            expect(event.isDefaultPrevented()).toBe(false);
        });
    });
    
    describe('directive initialization', function() {
        
        it('should be applied to the input element', function() {
            expect(input.length).toBe(1);
            expect(input.attr('acn-formatter')).toBeDefined();
        });
        
        it('should bind keypress event', function() {
            var events = $._data(input[0], 'events');
            expect(events).toBeDefined();
            expect(events.keypress).toBeDefined();
            expect(events.keypress.length).toBeGreaterThan(0);
        });
    });
});