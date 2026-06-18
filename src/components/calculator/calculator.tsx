import React, { useState, useEffect } from 'react';
import Display from './Display/Display';
import ButtonPad from './ButtonPad/ButtonPad';
import History from './History/History';
import type { Operator, Operation } from '../../types/calculator';
import styles from './Calculator.module.css';

import clickSound from '../../sounds/click.mp3';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [currentOperator, setCurrentOperator] = useState<Operator | null>(null);
  const [isNewNumber, setIsNewNumber] = useState<boolean>(true);
  const [history, setHistory] = useState<Operation[]>(() => {
  const saved = localStorage.getItem('calculatorHistory');

  return saved ? JSON.parse(saved) : [];
});
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const audio = new Audio(clickSound);

const playSound = (): void => {
  audio.currentTime = 0;
  audio.play().catch(() => {});
};


  const MAX_DIGITS = 12;
  const MAX_HISTORY = 5;

  useEffect(() => {
    if (display.length > MAX_DIGITS && !isNewNumber) {
      setDisplay(display.slice(0, MAX_DIGITS));
    }
  }, [display, isNewNumber]);

  const handleNumber = (num: string): void => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      if (num === '.' && display.includes('.')) return;
      setDisplay(display + num);
    }
  };

  const calculate = (prev: number, current: number, operator: Operator): number => {
    switch (operator) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        if (current === 0) {
          alert('No se puede dividir entre 0');
          return prev;
        }
        return prev / current;
      default:
        return current;
    }
  };

  const handleOperator = (operator: Operator): void => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (currentOperator) {
      const result = calculate(previousValue, currentValue, currentOperator);
      setDisplay(result.toString());
      setPreviousValue(result);
    }

    setCurrentOperator(operator);
    setIsNewNumber(true);
  };

  const handleEquals = (): void => {
    if (previousValue !== null && currentOperator) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, currentOperator);

      const roundedResult = Math.round(result * 100) / 100;
      setDisplay(roundedResult.toString());

      const newOperation: Operation = {
        id: Date.now(),
        expression: `${previousValue} ${currentOperator} ${currentValue}`,
        result: roundedResult,
        timestamp: new Date(),
      };

      setHistory((prev) => [newOperation, ...prev].slice(0, MAX_HISTORY));
      localStorage.setItem(
  'calculatorHistory',
  JSON.stringify([newOperation, ...history].slice(0, MAX_HISTORY))
);

      setPreviousValue(null);
      setCurrentOperator(null);
      setIsNewNumber(true);
    }
  };

  const handleClear = (): void => {
    setDisplay('0');
    setPreviousValue(null);
    setCurrentOperator(null);
    setIsNewNumber(true);
  };

  const handleBackspace = (): void => {
    if (display.length === 1) {
      setDisplay('0');
      setIsNewNumber(true);
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handlePercentage = (): void => {
    const value = parseFloat(display) / 100;
    setDisplay(value.toString());
  };

  const handleSquare = (): void => {
  const value = parseFloat(display);
  setDisplay((value * value).toString());
};


const handleRoot = (): void => {
  const value = parseFloat(display);

  if (value < 0) {
    alert('No existe raíz real de un número negativo');
    return;
  }

  setDisplay(Math.sqrt(value).toString());
};


const handleSign = (): void => {
  const value = parseFloat(display);
  setDisplay((-value).toString());
};

  const clearHistory = (): void => {
  setHistory([]);
  localStorage.removeItem('calculatorHistory');
};


useEffect(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    const key = event.key;

    if (!isNaN(Number(key))) {
      handleNumber(key);
    }

    if (['+', '-', '*', '/'].includes(key)) {
      handleOperator(key as Operator);
    }

    if (key === 'Enter') {
      handleEquals();
    }

    if (key === 'Backspace') {
      handleBackspace();
    }

    if (key === 'Escape') {
      handleClear();
    }

    if (key === '.') {
      handleNumber('.');
    }
  };

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };

}, [display, previousValue, currentOperator]);


return (
  <div className={styles.container}>

    <div className={styles.appLayout}>

      {/* CALCULADORA */}
      <div
        className={styles.calculatorWrapper}
        style={{
          background: darkMode ? '#1f2937' : 'white'
        }}
      >

        <h1
          className={styles.title}
          style={{
            color: darkMode ? 'white' : '#333'
          }}
        >
          🧮 Calculadora
        </h1>


        <button
          style={{ marginBottom: "20px" }}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️ Modo claro' : '🌙 Modo oscuro'}
        </button>


        <Display value={display} />


        <ButtonPad

onNumber={(num) => {
  playSound();
  handleNumber(num);
}}

onOperator={(op) => {
  playSound();
  handleOperator(op);
}}

onEquals={() => {
  playSound();
  handleEquals();
}}

onClear={() => {
  playSound();
  handleClear();
}}

onBackspace={() => {
  playSound();
  handleBackspace();
}}

onPercentage={() => {
  playSound();
  handlePercentage();
}}

onSquare={() => {
  playSound();
  handleSquare();
}}

onRoot={() => {
  playSound();
  handleRoot();
}}

onSign={() => {
  playSound();
  handleSign();
}}

/>

      </div>


      {/* HISTORIAL */}
      {history.length > 0 && (
        <div className={styles.historyPanel}>

          <History operations={history} />

          <button onClick={clearHistory}>
            🗑️ Limpiar
          </button>

        </div>
      )}

    </div>

  </div>
);
};

export default Calculator;