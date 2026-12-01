const numberInput = document.querySelector("#number-input");
const errorMessage = document.querySelector("#error-message");
const generateBtn = document.querySelector("#generate-btn");
const resultBox = document.querySelector("#result");
const emptyState = document.querySelector(".empty-state");
const resetBtn = document.querySelector("#reset-btn");

generateBtn.addEventListener("click", function() {
    const number = Number(numberInput.value);
    numberInput.classList.remove("error");
    errorMessage.textContent = "";

    let isValid = true;

    if (numberInput.value === "" || number < 1 || !Number.isInteger(number) || number > 1000) {
        numberInput.classList.add("error");
        errorMessage.textContent = "Please enter a valid number from 1 to 1000.";
        isValid = false;
    }
    if (isValid === false) {
        return;
    }

    resultBox.textContent = "";

    for (let i=1; i<=number; i++) {

        const newColumn = document.createElement("div");
        newColumn.classList.add("result-item");

        if (i % 3 === 0 && i % 5 === 0) {
            newColumn.textContent = "FizzBuzz";
            newColumn.classList.add("fizzbuzz");
        } else if (i % 3 === 0) {
            newColumn.textContent = "Fizz";
            newColumn.classList.add("fizz");
        } else if (i % 5 === 0) {
            newColumn.textContent = "Buzz";
            newColumn.classList.add("buzz");
        } else {
            newColumn.textContent = i;
        }
        resultBox.append(newColumn);
    }
});

resetBtn.addEventListener("click", function() {
    numberInput.value = "";
    numberInput.classList.remove("error");
    errorMessage.textContent = "";
    resultBox.textContent = "";
    resultBox.append(emptyState);
});

numberInput.addEventListener("input", function() {
    numberInput.classList.remove("error");
    errorMessage.textContent = "";
});