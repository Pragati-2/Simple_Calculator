let display = document.getElementById("display");
let currentInput = "";
let operator = null;
let firstOperand = null;

function appendValue(value)
{
    currentInput += value;
    display.value = currentInput;
}

function setOperation(op) 
{
    if (currentInput === "" && firstOperand === null)
        return;

    if (firstOperand === null) 
        {
        firstOperand = parseFloat(currentInput);
        } 
    else
        {
        firstOperand = calculate(firstOperand, parseFloat(currentInput), operator);
        display.value = firstOperand;
        }
    operator = op;
    currentInput = "";
}

function calculateResult() {
    if (operator === null || currentInput === "") return;
    let secondOperand = parseFloat(currentInput);
    let result = calculate(firstOperand, secondOperand, operator);
    display.value = result;
    firstOperand = result;
    currentInput = "";
    operator = null;
}

function calculate(a, b, op) {
    switch (op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return (b !== 0) ? (a / b) : "Error";
        case "^": return Math.pow(a, b);
        default: return b;
    }
}

function clearDisplay() {
    display.value = "";
    currentInput = "";
    operator = null;
    firstOperand = null;
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

function appendDecimal() {
    if (!currentInput.includes(".")) {
        currentInput += ".";
        display.value = currentInput;
    }
}

function toggleSign() {
    if (currentInput.startsWith("-")) {
        currentInput = currentInput.slice(1);
    } else {
        currentInput = "-" + currentInput;
    }
    display.value = currentInput;
}

function calculatePercentage() {
    if (currentInput !== "") {
        currentInput = (parseFloat(currentInput) / 100).toString();
        display.value = currentInput;
    }
}

function squareRoot() {
    if (currentInput !== "") {
        currentInput = Math.sqrt(parseFloat(currentInput)).toString();
        display.value = currentInput;
    }
}

function cubeRoot() {
    if (currentInput !== "") {
        currentInput = Math.cbrt(parseFloat(currentInput)).toString();
        display.value = currentInput;
    }
}

function square() {
    if (currentInput !== "") {
        currentInput = Math.pow(parseFloat(currentInput), 2).toString();
        display.value = currentInput;
    }
}

function cube() {
    if (currentInput !== "") {
        currentInput = Math.pow(parseFloat(currentInput), 3).toString();
        display.value = currentInput;
    }
}