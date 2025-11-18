/**
 * =========================================================
 * 1. String Manipulation Functions
 * =========================================================
 */

/**
 * 1. Reverse a String
 * Reverses the order of characters in a given string.
 * @param {string} str The input string.
 * @returns {string} The reversed string.
 */
function reverseString(str) {
  // 1. Split the string into an array of individual characters.
  // 2. Reverse the order of elements in the new array.
  // 3. Join the elements back together into a single string.
  return str.split('').reverse().join('');
}

/**
 * 2. Count Characters
 * Counts the total number of characters in a string.
 * @param {string} str The input string.
 * @returns {number} The character count (length).
 */
function countCharacters(str) {
  // The built-in .length property provides the character count.
  return str.length;
}

/**
 * 3. Capitalize Words
 * Capitalizes the first letter of each word in a sentence.
 * @param {string} sentence The input string (sentence).
 * @returns {string} The sentence with capitalized words.
 */
function capitalizeWords(sentence) {
  // 1. Convert the sentence to lowercase to standardize it.
  // 2. Split the sentence into an array of words based on spaces.
  return sentence.toLowerCase().split(' ').map(word => {
    // If the word is empty (e.g., from multiple spaces), return it as is.
    if (word.length === 0) return word;
    
    // 3. For each word, take the first character, capitalize it, 
    //    and concatenate it with the rest of the word (from index 1 onward).
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(' '); // 4. Join the capitalized words back into a single string.
}

/**
 * =========================================================
 * 2. Array Functions
 * =========================================================
 */

/**
 * 1. Find Maximum Value
 * Finds the largest number in an array of numbers.
 * @param {number[]} arr The array of numbers.
 * @returns {number | undefined} The maximum value or undefined if the array is empty.
 */
function findMaximum(arr) {
  if (arr.length === 0) return undefined;
  
  // Use the spread operator (...) to pass all array elements as arguments
  // to the built-in Math.max function.
  return Math.max(...arr);
}

/**
 * 1. Find Minimum Value
 * Finds the smallest number in an array of numbers.
 * @param {number[]} arr The array of numbers.
 * @returns {number | undefined} The minimum value or undefined if the array is empty.
 */
function findMinimum(arr) {
  if (arr.length === 0) return undefined;

  // Use the spread operator (...) to pass all array elements as arguments
  // to the built-in Math.min function.
  return Math.min(...arr);
}

/**
 * 2. Sum of Array
 * Calculates the sum of all elements in an array of numbers.
 * @param {number[]} arr The array of numbers.
 * @returns {number} The total sum.
 */
function sumArray(arr) {
  // Use the Array.prototype.reduce() method.
  // The accumulator (acc) starts at 0 (the initial value) and accumulates
  // the current value (current) from each iteration.
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

/**
 * 3. Filter Array
 * Filters out elements from an array based on a given condition (callback function).
 * @param {any[]} arr The input array.
 * @param {function(any): boolean} condition A function that returns true for elements to keep.
 * @returns {any[]} The new filtered array.
 */
function filterArray(arr, condition) {
  // The built-in .filter() method iterates over the array and returns a new 
  // array containing only the elements for which the condition function returns true.
  return arr.filter(condition);
}

/**
 * =========================================================
 * 3. Mathematical Functions
 * =========================================================
 */

/**
 * 1. Factorial
 * Calculates the factorial (n!) of a non-negative integer using recursion.
 * @param {number} n The non-negative integer.
 * @returns {number} The factorial of n.
 */
function factorial(n) {
  // Input validation for non-negative integer
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error("Factorial is only defined for non-negative integers.");
  }
  // Base case: 0! and 1! are both 1.
  if (n === 0 || n === 1) {
    return 1;
  }
  // Recursive step: n * factorial(n - 1)
  return n * factorial(n - 1);
}

/**
 * 2. Prime Number Check
 * Checks if a number is a prime number (only divisible by 1 and itself).
 * @param {number} n The number to check.
 * @returns {boolean} True if the number is prime, false otherwise.
 */
function isPrime(n) {
  // Numbers less than 2 are not prime (0, 1, negatives).
  if (n < 2) {
    return false;
  }
  // Check for divisibility from 2 up to the square root of n.
  // We only need to check up to the square root because if n has a divisor 
  // larger than its square root, it must also have a divisor smaller than its square root.
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      // If we find any divisor, it's not prime.
      return false;
    }
  }
  // If the loop completes without finding any divisors, the number is prime.
  return true;
}

/**
 * 3. Fibonacci Sequence
 * Generates the Fibonacci sequence up to a given number of terms.
 * The sequence starts with 0 and 1, and each subsequent number is the sum 
 * of the two preceding ones (0, 1, 1, 2, 3, 5, 8, ...).
 * @param {number} count The number of terms to generate.
 * @returns {number[]} An array containing the Fibonacci sequence.
 */
function generateFibonacci(count) {
  if (count <= 0) {
    return [];
  }
  if (count === 1) {
    return [0];
  }

  // Start with the first two terms
  const sequence = [0, 1]; 

  // Generate the rest of the terms
  for (let i = 2; i < count; i++) {
    // The next term is the sum of the last two terms in the array.
    const nextTerm = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextTerm);
  }

  return sequence;
}


/**
 * =========================================================
 * Demonstration / Test Cases
 * =========================================================
 */

console.log("--- String Manipulation ---");
console.log("1. Reverse 'hello':", reverseString('hello')); // olleh
console.log("2. Count 'JavaScript':", countCharacters('JavaScript')); // 10
console.log("3. Capitalize 'this is a test sentence':", capitalizeWords('this is a test sentence')); // This Is A Test Sentence

console.log("\n--- Array Functions ---");
const numbers = [2, 5, 1, 9, 4];
console.log("1. Max in [2, 5, 1, 9, 4]:", findMaximum(numbers)); // 9
console.log("1. Min in [2, 5, 1, 9, 4]:", findMinimum(numbers)); // 1
console.log("2. Sum of [2, 5, 1, 9, 4]:", sumArray(numbers)); // 21
const isEven = (num) => num % 2 === 0;
console.log("3. Filter even numbers from [1, 2, 3, 4, 5]:", filterArray([1, 2, 3, 4, 5], isEven)); // [2, 4]

console.log("\n--- Mathematical Functions ---");
console.log("1. Factorial of 5 (5!):", factorial(5)); // 120
console.log("2. Is 7 prime?:", isPrime(7)); // true
console.log("2. Is 10 prime?:", isPrime(10)); // false
console.log("3. Fibonacci Sequence (8 terms):", generateFibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]