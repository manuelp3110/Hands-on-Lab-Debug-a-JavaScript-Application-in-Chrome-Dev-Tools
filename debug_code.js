function performOperation() {
  let num1 = parseInt(document.getElementById('input1').value);
  let num2 = parseInt(document.getElementById('input2').value);

  if (!isNaN(num1) && !isNaN(num2)) {
    let addResult = add(num1, num2);
    let multiplyResult = multiply(num1, num2);
    let divideResult = divide(num1, num2);

    displayResult(addResult, multiplyResult, divideResult);
  } else {
    displayResult('Please enter valid numbers');
  }
}

function add(a, b) {
  debugger;
  return a + b;
}

function multiply(a, b) {
  debugger;
  return a * b;
}

function divide(a, b) {
  debugger;
  if (b === 0) return 'Cannot divide by zero';
  return a / b;
}

function displayResult(add, multiply, divide) {
  // Try assigning a character value
  let charValue = 'A';
  debugger; // observe charValue here in browser devtools

  const resultElement = document.getElementById('result');
  resultElement.textContent = 
    `Addition: ${add} | Multiplication: ${multiply} | Division: ${divide} | Char: ${charValue}`;
}
