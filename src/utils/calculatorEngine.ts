import { Operator } from '../types/calculator.types';

/**
 * Calculator Engine - Handles all mathematical operations
 * Mimics iOS calculator behavior (left-to-right evaluation, no operator precedence)
 */

/**
 * Perform a mathematical operation
 * @param left - Left operand
 * @param right - Right operand
 * @param operator - Operation to perform
 * @returns Result of the operation or "Error" for invalid operations
 */
export function calculate(left: string, right: string, operator: Operator): string {
  const leftNum = parseFloat(left);
  const rightNum = parseFloat(right);

  if (isNaN(leftNum) || isNaN(rightNum)) {
    return 'Error';
  }

  let result: number;

  switch (operator) {
    case '+':
      result = leftNum + rightNum;
      break;
    case '-':
      result = leftNum - rightNum;
      break;
    case '×':
      result = leftNum * rightNum;
      break;
    case '÷':
      if (rightNum === 0) {
        return 'Error';
      }
      result = leftNum / rightNum;
      break;
    case '%':
      result = leftNum * (rightNum / 100);
      break;
    default:
      return 'Error';
  }

  // Handle very large/small numbers with scientific notation
  if (Math.abs(result) > 999999999) {
    return result.toExponential(2);
  }

  // Remove trailing zeros after decimal point
  const resultStr = result.toString();
  if (resultStr.includes('.')) {
    return parseFloat(result.toFixed(10)).toString();
  }

  return resultStr;
}

/**
 * Format display value for better readability
 * @param value - Current display value
 * @returns Formatted value
 */
export function formatDisplayValue(value: string): string {
  // Don't format if it's an error or empty
  if (value === 'Error' || value === '') {
    return value;
  }

  // Don't format if currently typing a decimal number
  if (value.endsWith('.') || value === '-') {
    return value;
  }

  const num = parseFloat(value);
  if (isNaN(num)) {
    return value;
  }

  return value;
}

/**
 * Handle percentage operation
 * @param currentValue - Current display value
 * @param previousValue - Previous value (if any)
 * @param operation - Current operation (if any)
 * @returns New value after percentage calculation
 */
export function handlePercentage(
  currentValue: string,
  previousValue: string | null,
  operation: Operator | null
): string {
  const current = parseFloat(currentValue);

  if (isNaN(current)) {
    return 'Error';
  }

  // If there's a previous operation, calculate percentage of previous value
  if (previousValue && operation) {
    const prev = parseFloat(previousValue);
    const percentage = (prev * current) / 100;
    return percentage.toString();
  }

  // Otherwise, just divide by 100
  return (current / 100).toString();
}

/**
 * Toggle the sign of a number
 * @param value - Current value
 * @returns Value with toggled sign
 */
export function toggleSign(value: string): string {
  if (value === '0' || value === 'Error') {
    return value;
  }

  const num = parseFloat(value);
  if (isNaN(num)) {
    return value;
  }

  return (-num).toString();
}
