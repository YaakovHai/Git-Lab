let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    if (num === '.' && expression.includes('.')) {
        return;
    }
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '' && op !== '-') {
        return;
    }
    
    // Prevent multiple operators in a row
    if (expression && ['+', '-', '*', '/', '%'].includes(expression[expression.length - 1])) {
        if (op === '-' && !['+', '-', '*', '/', '%'].includes(expression[expression.length - 2])) {
            expression += op;
            updateDisplay();
        } else if (op !== '-') {
            expression = expression.slice(0, -1) + op;
            updateDisplay();
        }
        return;
    }
    
    expression += op;
    updateDisplay();
}

function updateDisplay() {
    display.value = expression || '0';
}

function calculate() {
    if (expression === '') return;
    
    try {
        // Replace % with /100 for correct calculation
        let calc = expression.replace(/%/g, '/100');
        let result = eval(calc);
        
        // Round to avoid floating point issues
        result = Math.round(result * 100000000) / 100000000;
        
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function backspace() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});

// Initialize display
updateDisplay();
