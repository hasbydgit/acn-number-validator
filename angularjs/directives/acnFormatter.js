// Simple ACN input directive - focused on learning AngularJS concepts
angular.module('acnValidatorApp').directive('acnFormatter', function() {
    return {
        restrict: 'A',
        link: function(scope, element) {
            element.on('keypress', function(e) {
                var char = String.fromCharCode(e.which);
                
                if (!/[0-9]/.test(char) && e.which !== 8 && e.which !== 0) {
                    e.preventDefault();
                }
            });
            
            element.on('input', function() {
                var value = element.val();
                
                var digitsOnly = value.replace(/\D/g, '');
                
                if (digitsOnly.length > 9) {
                    digitsOnly = digitsOnly.substring(0, 9);
                    element.val(digitsOnly);
                }
                
                if (scope.vm && scope.vm.onInputChange) {
                    scope.vm.onInputChange();
                }
            });
            
            element.on('paste', function() {
                setTimeout(function() {
                    var value = element.val();
                    var digitsOnly = value.replace(/\D/g, '').substring(0, 9);
                    element.val(digitsOnly);
                    scope.$apply();
                }, 0);
            });
        }
    };
});