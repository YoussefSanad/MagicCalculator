export type Operator = '+' | '-' | '×' | '÷' | '%';

export type ButtonType = 'number' | 'operator' | 'function' | 'equals';

export interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operation: Operator | null;
  typedNumbers: string[];
  multiplicationCount: number;
  waitingForNewValue: boolean;
  isError: boolean;
}

export interface ButtonConfig {
  label: string;
  value: string;
  type: ButtonType;
  wide?: boolean;
}
