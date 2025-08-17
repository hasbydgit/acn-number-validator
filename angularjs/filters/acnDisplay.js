angular.module('acnValidatorApp').filter('acnDisplay', function() {
    return function(input) {
        if (!input) return '';
        
        if (!/^\d{9}$/.test(input)) {
            return input;
        }
        
        // Format as: 123 456 789
        return input.substring(0, 3) + ' ' + input.substring(3, 6) + ' ' + input.substring(6, 9);
    };
});