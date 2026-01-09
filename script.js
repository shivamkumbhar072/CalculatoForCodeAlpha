const display = document.querySelector('.display');
const previousOperation = document.querySelector('.previous-operation');
const buttons = document.querySelectorAll('.btn');
let currentInput = '';
let previousInput = '';
let operator = '';
let resetDisplay = false;

function updateDisplay() {
    display.value = currentInput || '0';
    if (previousInput && operator) {
        previousOperation.textContent = `${previousInput} ${operator}`;
    } else {
        previousOperation.textContent = '';
    }
}

function calculate() {
    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);
    let result = 0;

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                result = 'Error';
            } else {
                result = prev / current;
            }
            break;
        default:
            return;
    }

    if (result === 'Error') {
        currentInput = 'Error';
    } else {
        currentInput = result.toString();
        if (currentInput.length > 12) {
            currentInput = parseFloat(result.toPrecision(12)).toString();
        }
    }
    
    previousInput = '';
    operator = '';
    resetDisplay = true;
}

function handleNumber(number) {
    if (resetDisplay) {
        currentInput = '';
        resetDisplay = false;
    }
    
    if (number === '.' && currentInput.includes('.')) return;
    
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    
    if (currentInput.length > 12) return;
}

function handleOperator(op) {
    if (currentInput === '') return;
    
    if (previousInput !== '' && operator !== '') {
        calculate();
    }
    
    operator = op;
    previousInput = currentInput;
    currentInput = '';
}

function clearAll() {
    currentInput = '';
    previousInput = '';
    operator = '';
    resetDisplay = false;
}

function backspace() {
    if (currentInput === 'Error') {
        clearAll();
    } else {
        currentInput = currentInput.slice(0, -1);
        if (currentInput === '') {
            currentInput = '0';
            resetDisplay = true;
        }
    }
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const number = button.getAttribute('data-number');
        const op = button.getAttribute('data-operator');
        const action = button.getAttribute('data-action');

        if (number !== null) {
            handleNumber(number);
        } else if (op !== null) {
            handleOperator(op);
        } else if (action === 'equals') {
            if (previousInput && operator && currentInput) {
                calculate();
            }
        } else if (action === 'clear') {
            clearAll();
        } else if (action === 'backspace') {
            backspace();
        }

        updateDisplay();
    });
});

document.addEventListener('keydown', event => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        handleNumber(key);
    } else if (key === '.') {
        handleNumber('.');
    } else if (key === '+') {
        handleOperator('+');
    } else if (key === '-') {
        handleOperator('-');
    } else if (key === '*') {
        handleOperator('×');
    } else if (key === '/') {
        event.preventDefault();
        handleOperator('÷');
    } else if (key === 'Enter' || key === '=') {
        if (previousInput && operator && currentInput) {
            calculate();
        }
    } else if (key === 'Escape' || key === 'Delete') {
        clearAll();
    } else if (key === 'Backspace') {
        backspace();
    } else {
        return;
    }
    
    updateDisplay();
    
    const button = document.querySelector(`[data-number="${key}"], 
        [data-operator="${key === '*' ? '×' : key === '/' ? '÷' : key}"], 
        [data-action="${key === 'Enter' || key === '=' ? 'equals' : 
                      key === 'Escape' || key === 'Delete' ? 'clear' : 
                      key === 'Backspace' ? 'backspace' : ''}"]`);
    
    if (button) {
        button.classList.add('active');
        setTimeout(() => button.classList.remove('active'), 150);
    }
});

updateDisplay();