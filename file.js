const display = document.querySelector('input');
const buttons = document.querySelectorAll('button');

const isOperator = (char) => ['+', '-', '*', '/'].includes(char);

function safeEval(expr) {
  return Function('return ' + expr)(); 
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;
    const current = display.value;
    const lastChar = current.slice(-1);

    if (value === 'C') {
      display.value = ""; 
    } else if (value === 'B') {
      display.value = current.slice(0, -1); 
    } else if (value === '=') {
      if (isOperator(lastChar)) return;
      try {
        const result = safeEval(current);
        if (!isFinite(result)) {
          display.value = 'Error';
        } else {
          display.value = result;
        }
      } catch {
        display.value = 'Error';
      }
    } else {
      
        if (isOperator(value)) {
          if (current === "" || isOperator(lastChar)) {
            return;
          }
        }

        display.value += value;
      
    }
  });
});
