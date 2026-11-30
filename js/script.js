
const numberInput = document.getElementById("numberInput");
const checkButton = document.getElementById("checkButton");
const clearButton = document.getElementById("clearButton");

const result = document.getElementById("result");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const resultIcon = document.getElementById("resultIcon");

function showResult(title, message, icon, status) {
    resultTitle.textContent = title;
    resultMessage.textContent = message;
    resultIcon.textContent = icon;

    result.className = "result " + status;
}

function checkNumber() {
    const value = numberInput.value.trim();

    if (value === "") {
        showResult(
            "Invalid Input",
            "Please enter a number first.",
            "!",
            "error"
        );
        return;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        showResult(
            "Invalid Input",
            "Please enter a valid number.",
            "!",
            "error"
        );
        return;
    }

    if (!Number.isInteger(number)) {
        showResult(
            "Invalid Input",
            "Please enter a whole number.",
            "!",
            "error"
        );
        return;
    }

    if (!Number.isSafeInteger(number)) {
        showResult(
            "Invalid Input",
            "The number is too large to check accurately.",
            "!",
            "error"
        );
        return;
    }

    if (number <= 1) {
        showResult(
            "Not a Prime Number",
            "A prime number must be greater than 1.",
            "×",
            "failure"
        );
        return;
    }

    if (isPrime(number)) {
        showResult(
            "Prime Number",
            number + " is only divisible by 1 and itself.",
            "✓",
            "success"
        );
    } else {
        showResult(
            "Not a Prime Number",
            number + " has more than two positive divisors.",
            "×",
            "failure"
        );
    }
}

function clearInput() {
    numberInput.value = "";
    result.className = "result hidden";

    numberInput.focus();
}

checkButton.addEventListener("click", checkNumber);
clearButton.addEventListener("click", clearInput);

numberInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkNumber();
    }
});
