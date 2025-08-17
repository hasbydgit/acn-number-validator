angular.module("acnValidatorApp").service("ACNValidationService", function () {
  var service = this;

  service.validate = function (acn) {
    var result = {
      isValid: false,
      errorMessage: "",
    };

    if (!acn) {
      result.errorMessage = "ACN number is required";
      return result;
    }

    var cleanACN = acn.replace(/\s/g, "");

    if (!/^\d+$/.test(cleanACN)) {
      result.errorMessage = "ACN must contain only digits";
      return result;
    }

    if (cleanACN.length !== 9) {
      result.errorMessage = "ACN must be exactly 9 digits";
      return result;
    }

    if (service.isValidCheckDigit(cleanACN)) {
      result.isValid = true;
    } else {
      result.errorMessage = "Invalid ACN - check digit verification failed";
    }

    return result;
  };

  service.isValidCheckDigit = function (acn) {
    var weights = [8, 7, 6, 5, 4, 3, 2, 1];
    var digits = acn.split("").map(function (digit) {
      return parseInt(digit);
    });

    var sum = 0;
    for (var i = 0; i < 8; i++) {
      sum += digits[i] * weights[i];
    }

    var remainder = sum % 10;
    var calculatedCheckDigit = 0;

    if (remainder > 0) calculatedCheckDigit = 10 - remainder;

    return calculatedCheckDigit === digits[8];
  };
});
