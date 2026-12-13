// Function to divide two numbers with error handling
function safeDivide(numerator, denominator) {
  try {
    // Check if the denominator is zero
    if (denominator === 0) {
      throw new Error("Cannot divide by zero");
    }

    // Perform the division
    const result = numerator / denominator;

    // Return the result
    return result;
  } catch (error) {
    // Display an error message
    console.error("Error:", error.message);
  }
}

// Test the function with valid inputs
console.log("Result:", safeDivide(10, 2)); // Should print 5

// Test the function with division by zero
//console.log("Result:", safeDivide(10, 0)); // Should trigger the error message

// Test the function with other inputs
//console.log("Result:", safeDivide(20, 4)); // Should print 5
//console.log("Result:", safeDivide(15, 3)); // Should print 5