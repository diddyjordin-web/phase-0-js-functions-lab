// 1. calculateTax
function calculateTax(amount) {
  return amount * 0.1;
}

// 2. convertToUpperCase
function convertToUpperCase(text) {
  return text.toUpperCase();
}

// 3. findMaximum
function findMaximum(num1, num2) {
  return Math.max(num1, num2);
}

// 4. isPalindrome
function isPalindrome(word) {
  const cleaned = word.toLowerCase();
  return cleaned === cleaned.split('').reverse().join('');
}

// 5. calculateDiscountedPrice
function calculateDiscountedPrice(originalPrice, discountPercentage) {
  const discountAmount = originalPrice * (discountPercentage / 100);
  return originalPrice - discountAmount;
}

// This is required for the test to function properly
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };



