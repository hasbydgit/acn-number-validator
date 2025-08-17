angular.module("acnValidatorApp").controller("MainController", [
  "ACNValidationService",
  function (ACNValidationService) {
    var vm = this;

    vm.acnNumber = "";
    vm.isValid = false;
    vm.hasError = false;
    vm.errorMessage = "";
    vm.showResult = false;

    vm.validateACN = function () {
      if (!vm.acnNumber) {
        vm.hasError = true;
        vm.errorMessage = "Please enter an ACN number";
        vm.showResult = false;
        return;
      }

      var result = ACNValidationService.validate(vm.acnNumber);

      vm.isValid = result.isValid;
      vm.hasError = !result.isValid;
      vm.errorMessage = result.errorMessage;
      vm.showResult = true;
    };

    vm.resetForm = function () {
      vm.acnNumber = "";
      vm.isValid = false;
      vm.hasError = false;
      vm.errorMessage = "";
      vm.showResult = false;
    };

    vm.loadSampleACN = function (acn) {
      vm.acnNumber = acn;
      vm.validateACN();
    };

    vm.onInputChange = function () {
      if (vm.showResult) {
        vm.showResult = false;
      }
      vm.hasError = false;
      vm.errorMessage = "";
    };
  },
]);
