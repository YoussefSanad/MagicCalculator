import { useState } from 'react';
import { CalculatorState, Operator } from '../types/calculator.types';
import { calculate, handlePercentage, toggleSign } from '../utils/calculatorEngine';
import { getDisplayResult } from '../utils/dateForce';

const initialState: CalculatorState = {
  currentValue: '0',
  previousValue: null,
  operation: null,
  typedNumbers: [],
  multiplicationCount: 0,
  waitingForNewValue: false,
  isError: false,
};

export const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>(initialState);
  const [forceMode, setForceMode] = useState<'date' | 'custom'>('date');
  const [customNumber, setCustomNumber] = useState('');
  const [multiplicationThreshold, setMultiplicationThreshold] = useState(4);

  // Handle number button press
  const handleNumberPress = (digit: string) => {
    setState(prev => {
      // If error state, clear it first
      if (prev.isError) {
        return {
          ...initialState,
          currentValue: digit,
        };
      }

      // If waiting for new value after operator press
      if (prev.waitingForNewValue) {
        return {
          ...prev,
          currentValue: digit,
          waitingForNewValue: false,
        };
      }

      // Handle decimal point
      if (digit === '.') {
        if (prev.currentValue.includes('.')) {
          return prev; // Already has decimal point
        }
        return {
          ...prev,
          currentValue: prev.currentValue + digit,
        };
      }

      // Limit to reasonable number of digits
      if (prev.currentValue.replace(/[.-]/g, '').length >= 9) {
        return prev;
      }

      // Append digit to current value
      const newValue = prev.currentValue === '0' && digit !== '.'
        ? digit
        : prev.currentValue + digit;

      return {
        ...prev,
        currentValue: newValue,
      };
    });
  };

  // Handle operator button press (+, -, ×, ÷)
  const handleOperatorPress = (operator: Operator) => {
    setState(prev => {
      // Store the current number before applying operator
      let updatedNumbers = [...prev.typedNumbers];
      if (!prev.waitingForNewValue && prev.currentValue !== '0') {
        updatedNumbers.push(prev.currentValue);
      }

      // Track multiplications - increment EVERY time × is pressed
      let newMultCount = prev.multiplicationCount;
      if (operator === '×') {
        newMultCount += 1;
      }

      // If there's a previous operation, calculate it first
      if (prev.previousValue && prev.operation && !prev.waitingForNewValue) {
        const result = calculate(prev.previousValue, prev.currentValue, prev.operation);

        return {
          ...prev,
          currentValue: result,
          previousValue: result,
          operation: operator,
          multiplicationCount: newMultCount,
          typedNumbers: updatedNumbers,
          waitingForNewValue: true,
          isError: result === 'Error',
        };
      }

      return {
        ...prev,
        previousValue: prev.currentValue,
        operation: operator,
        multiplicationCount: newMultCount,
        typedNumbers: updatedNumbers,
        waitingForNewValue: true,
      };
    });
  };

  // Handle equals button press
  const handleEquals = () => {
    setState(prev => {
      // Store the current number before calculation
      let updatedNumbers = [...prev.typedNumbers];
      if (prev.currentValue !== '0' && !prev.waitingForNewValue) {
        updatedNumbers.push(prev.currentValue);
      }

      // If no operation pending, just return current state
      if (!prev.operation || !prev.previousValue) {
        return {
          ...prev,
          typedNumbers: updatedNumbers,
        };
      }

      // Calculate the result
      const actualResult = calculate(prev.previousValue, prev.currentValue, prev.operation);

      // Apply date force if threshold multiplications reached
      const displayValue = getDisplayResult(actualResult, prev.multiplicationCount, forceMode, customNumber, multiplicationThreshold);

      return {
        ...prev,
        currentValue: displayValue,
        previousValue: null,
        operation: null,
        multiplicationCount: 0, // Reset multiplication count after equals
        typedNumbers: updatedNumbers, // Keep numbers until app backgrounds
        waitingForNewValue: true,
        isError: actualResult === 'Error',
      };
    });
  };

  // Handle clear button press (keeps memory until equals)
  const handleClear = () => {
    setState({
      ...initialState,
      typedNumbers: state.typedNumbers, // Keep the memory
    });
  };

  // Handle all clear (AC) - clears everything including memory
  const handleAllClear = () => {
    setState(initialState);
  };

  // Handle percentage button press
  const handlePercentagePress = () => {
    setState(prev => {
      const result = handlePercentage(prev.currentValue, prev.previousValue, prev.operation);
      return {
        ...prev,
        currentValue: result,
        waitingForNewValue: true,
        isError: result === 'Error',
      };
    });
  };

  // Handle sign toggle (+/-) button press
  const handleToggleSign = () => {
    setState(prev => {
      const result = toggleSign(prev.currentValue);
      return {
        ...prev,
        currentValue: result,
      };
    });
  };

  // Get typed numbers (for notification)
  const getTypedNumbers = (): string[] => {
    return state.typedNumbers;
  };

  // Clear memory after sending notification
  const clearMemory = () => {
    setState(prev => ({
      ...prev,
      typedNumbers: [],
    }));
  };

  // Set force settings (mode, custom number, and threshold)
  const setForceSettings = (mode: 'date' | 'custom', number: string, threshold: number) => {
    setForceMode(mode);
    setCustomNumber(number);
    setMultiplicationThreshold(threshold);
  };

  return {
    currentValue: state.currentValue,
    operation: state.operation,
    handleNumberPress,
    handleOperatorPress,
    handleEquals,
    handleClear,
    handleAllClear,
    handlePercentagePress,
    handleToggleSign,
    getTypedNumbers,
    clearMemory,
    setForceSettings,
    forceMode,
    customNumber,
    multiplicationThreshold,
  };
};
