import { useState } from 'react';

export const useCalculator = () => {
  const [formula, setFormula] = useState('');
  const [number, setNumber] = useState('0');
  const [history, setHistory] = useState<string[]>([]);
  const [isResult, setIsResult] = useState(false);

  // 1. Botón C (Limpiar)
  const clean = () => {
    setNumber('0');
    setFormula('');
    setIsResult(false);
    setHistory([]); // Limpia también el historial del reloj
  };

  // 2. Botón del (Borrar último dígito)
  const deleteLast = () => {
    if (isResult) {
      clean();
      return;
    }
    if (number.length === 1 || (number.length === 2 && number.startsWith('-'))) {
      setNumber('0');
    } else {
      setNumber(number.slice(0, -1));
    }
  };

  // 3. Construir el número en pantalla
  const buildNumber = (numberString: string) => {
    if (isResult) {
      setNumber(numberString === '.' ? '0.' : numberString);
      setIsResult(false);
      return;
    }

    if (number.includes('.') && numberString === '.') return;
    
    if (number.startsWith('0') || number.startsWith('-0')) {
      if (numberString === '.') {
        setNumber(number + numberString);
      } else if (numberString === '0' && number.includes('.')) {
        setNumber(number + numberString);
      } else if (numberString !== '0' && !number.includes('.')) {
        setNumber(numberString);
      } else if (numberString === '0' && !number.includes('.')) {
        return;
      } else {
        setNumber(number + numberString);
      }
    } else {
      setNumber(number + numberString);
    }
  };

  // 4. Operadores Matemáticos
  const addOperator = (operator: string) => {
    if (number !== '0' || isResult) {
      setFormula(prev => (prev ? prev + ' ' : '') + number + ' ' + operator);
      setNumber('0');
      setIsResult(false);
    } else if (formula.length > 0) {
      setFormula(prev => prev.trim().slice(0, -1).trim() + ' ' + operator);
    }
  };

  const divideOperation = () => addOperator('÷');
  const multiplyOperation = () => addOperator('x');
  const subtractOperation = () => addOperator('-');
  const addOperation = () => addOperator('+');

  // 5. Botón Igual (=)
  const calculateResult = () => {
    if (!formula) return;

    const finalFormula = `${formula} ${number}`.trim();
    const evalFormula = finalFormula.replace(/x/g, '*').replace(/÷/g, '/');

    try {
      const result = new Function('return ' + evalFormula)();
      const resultString = Number.isInteger(result) ? result.toString() : result.toFixed(4).replace(/\.?0+$/, '');

      const newHistoryEntry = `${finalFormula} = ${resultString}`;
      setHistory([newHistoryEntry, ...history]);

      setFormula(''); 
      setNumber(resultString);
      setIsResult(true);
    } catch (error) {
      setNumber('Error');
    }
  };

  // 6. Botón Porcentaje (%)
  const percentageOperation = () => {
    const currentNum = parseFloat(number);
    if (!isNaN(currentNum)) {
      setNumber(String(currentNum / 100));
    }
  };

  // 7. Botón Cambio de Signo (+/-)
  const toggleSign = () => {
    if (number.includes('-')) {
      setNumber(number.replace('-', ''));
    } else {
      setNumber('-' + number);
    }
  };

  // EXPORTAMOS TODO PARA QUE INDEX.TSX LO PUEDA USAR
  return {
    number,
    formula,
    history,
    buildNumber,
    clean,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
    percentageOperation,
    toggleSign,
  };
};