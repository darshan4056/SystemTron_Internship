
let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

const result = document.getElementById("result");
const previous = document.getElementById("previous");

function updateDisplay() {
    result.value = currentInput;
}

function appendNumber(number) {
    if (currentInput === "Error") clearDisplay();

    if (shouldReset) {
        currentInput = number === "." ? "0." : number;
        shouldReset = false;
    } else if (number === "." && currentInput.includes(".")) {
        return;
    } else if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === "Error") return;

    if (operator && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    operator = op;
    previous.textContent = previousInput + " " + op;
    shouldReset = true;
}

function calculate() {
    if (!operator || shouldReset) return;

    let first = parseFloat(previousInput);
    let second = parseFloat(currentInput);
    let answer;

    switch (operator) {
        case "+":
            answer = first + second;
            break;
        case "-":
            answer = first - second;
            break;
        case "*":
            answer = first * second;
            break;
        case "/":
            answer = second === 0 ? null : first / second;
            break;
        case "%":
            answer = first % second;
            break;
    }

    previous.textContent = "";

    if (answer === null || !Number.isFinite(answer)) {
        currentInput = "Error";
    } else {
        currentInput = String(Number(answer.toPrecision(12)));
    }

    operator = null;
    previousInput = "";
    shouldReset = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;
    previous.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (currentInput === "Error" || shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.slice(0, -1);
        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }

    updateDisplay();
}

// Button events
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        appendOperator(button.dataset.operator);
    });
});

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearDisplay);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);

document.querySelector('[data-action="calculate"]')
    .addEventListener("click", calculate);

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendNumber(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        appendOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearDisplay();
    }
});

