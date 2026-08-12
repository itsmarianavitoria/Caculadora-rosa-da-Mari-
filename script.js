const display = document.querySelector('#display');
const operationDisplay = document.querySelector('#operation');
const keys = document.querySelectorAll('.key');

let currentValue = '0';
let previousValue = null;
let selectedOperator = null;
let waitingForNewValue = false;

const operatorSymbols = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷'
};

const formatValue = (value) => value.replace('.', ',');

const updateDisplay = () => {
  display.textContent = formatValue(currentValue);

  operationDisplay.textContent =
    previousValue !== null && selectedOperator
      ? `${formatValue(previousValue)} ${
          operatorSymbols[selectedOperator]
        }`
      : '\u00A0';
};

const inputNumber = (number) => {
  if (currentValue === 'Erro' || waitingForNewValue) {
    currentValue = number;
    waitingForNewValue = false;
  } else if (currentValue.length < 12) {
    currentValue =
      currentValue === '0'
        ? number
        : currentValue + number;
  }

  updateDisplay();
};

const inputDecimal = () => {
  if (currentValue === 'Erro' || waitingForNewValue) {
    currentValue = '0.';
    waitingForNewValue = false;
  } else if (!currentValue.includes('.')) {
    currentValue += '.';
  }

  updateDisplay();
};

const performCalculation = (
  firstValue,
  secondValue,
  operator
) => {
  const operations = {
    '+': () => firstValue + secondValue,
    '-': () => firstValue - secondValue,
    '*': () => firstValue * secondValue,
    '/': () => secondValue === 0
      ? null
      : firstValue / secondValue
  };

  return operations[operator]();
};

const calculate = () => {
  if (
    previousValue === null ||
    !selectedOperator ||
    currentValue === 'Erro'
  ) {
    return;
  }

  const result = performCalculation(
    Number(previousValue),
    Number(currentValue),
    selectedOperator
  );

  currentValue =
    result === null
      ? 'Erro'
      : String(Number(result.toFixed(10)));

  previousValue = null;
  selectedOperator = null;
  waitingForNewValue = true;

  updateDisplay();
};

const chooseOperator = (operator) => {
  if (currentValue === 'Erro') {
    return;
  }

  if (selectedOperator && !waitingForNewValue) {
    calculate();
  }

  previousValue = currentValue;
  selectedOperator = operator;
  waitingForNewValue = true;

  updateDisplay();
};

const clearCalculator = () => {
  currentValue = '0';
  previousValue = null;
  selectedOperator = null;
  waitingForNewValue = false;

  updateDisplay();
};

const toggleSign = () => {
  if (currentValue !== '0' && currentValue !== 'Erro') {
    currentValue = String(Number(currentValue) * -1);
    updateDisplay();
  }
};

const percentage = () => {
  if (currentValue !== 'Erro') {
    currentValue = String(Number(currentValue) / 100);
    updateDisplay();
  }
};

const deleteLastCharacter = () => {
  if (currentValue === 'Erro' || waitingForNewValue) {
    return;
  }

  currentValue =
    currentValue.length > 1
      ? currentValue.slice(0, -1)
      : '0';

  if (currentValue === '-') {
    currentValue = '0';
  }

  updateDisplay();
};

const handleAction = (action) => {
  const actions = {
    clear: clearCalculator,
    'toggle-sign': toggleSign,
    percentage,
    decimal: inputDecimal,
    delete: deleteLastCharacter,
    calculate
  };

  actions[action]?.();
};

const handleClick = (event) => {
  const {
    number,
    operator,
    action
  } = event.currentTarget.dataset;

  if (number !== undefined) {
    inputNumber(number);
  }

  if (operator) {
    chooseOperator(operator);
  }

  if (action) {
    handleAction(action);
  }
};

const handleKeyboard = (event) => {
  if (/^[0-9]$/.test(event.key)) {
    inputNumber(event.key);
  }

  if (event.key === '.' || event.key === ',') {
    inputDecimal();
  }

  if (['+', '-', '*', '/'].includes(event.key)) {
    chooseOperator(event.key);
  }

  if (event.key === 'Enter' || event.key === '=') {
    calculate();
  }

  if (event.key === 'Backspace') {
    deleteLastCharacter();
  }

  if (event.key === 'Escape') {
    clearCalculator();
  }
};

keys.forEach((key) => {
  key.addEventListener('click', handleClick);
});

document.addEventListener('keydown', handleKeyboard);

updateDisplay();