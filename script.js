const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentOperand.textContent = currentValue;
    previousOperand.textContent = previousValue;
}

function appendNumber(number) {
    if (currentValue === "Error") clearCalculator();

    if (shouldReset) {
        currentValue = number;
        shouldReset = false;
    } else {
        if (currentValue === "0") {
            currentValue = number;
        } else if (currentValue.length < 15) {
            currentValue += number;
        }
    }

    updateDisplay();
}

function addDecimal() {
    if (currentValue === "Error") clearCalculator();

    if (shouldReset) {
        currentValue = "0";
        shouldReset = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function chooseOperation(selectedOperator) {
    if (currentValue === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousValue = currentValue;
    operator = selectedOperator;
    shouldReset = true;

    updateDisplay();
    previousOperand.textContent += " " + operator;
}

function calculate() {
    if (operator === null || shouldReset) return;

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "×":
            result = firstNumber * secondNumber;
            break;

        case "÷":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    currentValue = String(Number(result.toPrecision(12)));
    previousValue = "";
    operator = null;
    shouldReset = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}

function deleteNumber() {
    if (currentValue === "Error" || shouldReset) {
        currentValue = "0";
        shouldReset = false;
    } else {
        currentValue = currentValue.slice(0, -1) || "0";
    }

    updateDisplay();
}

// Button Click Events
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operation]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });
});

document.querySelector('[data-action="decimal"]')
    .addEventListener("click", addDecimal);

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);

document.querySelector('[data-action="equals"]')
    .addEventListener("click", calculate);

// Keyboard Support (Bonus)
document.addEventListener("keydown", event => {
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    }

    else if (event.key === ".") {
        addDecimal();
    }

    else if (event.key === "+") {
        chooseOperation("+");
    }

    else if (event.key === "-") {
        chooseOperation("-");
    }

    else if (event.key === "*") {
        chooseOperation("×");
    }

    else if (event.key === "/") {
        event.preventDefault();
        chooseOperation("÷");
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteNumber();
    }

    else if (event.key === "Escape") {
        clearCalculator();
    }
});