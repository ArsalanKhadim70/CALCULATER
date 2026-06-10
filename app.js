const display = document.getElementById("display");

function appendToDisplay(value) {
    display.value += value;
    display.classList.add('animate');
    setTimeout(() => display.classList.remove('animate'), 200);
}

function clearDisplay() {
    display.value = "";
    display.classList.add('animate');
    setTimeout(() => display.classList.remove('animate'), 200);
}

function calculateResult() {
    try {
        let result = eval(display.value);
        if (result === undefined || result === null) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
    }
    display.classList.add('animate');
    setTimeout(() => display.classList.remove('animate'), 200);
}

document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') {
        appendToDisplay(event.key);
    } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        appendToDisplay(event.key);
    } else if (event.key === '.' || event.key === '%') {
        appendToDisplay(event.key);
    } else if (event.key === 'Enter' || event.key === '=') {
        calculateResult();
    } else if (event.key === 'Escape' || event.key === 'c' || event.key === 'C') {
        clearDisplay();
    }
});