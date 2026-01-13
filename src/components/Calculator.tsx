import React, { useState } from 'react';
import { View, SafeAreaView, StatusBar } from 'react-native';
import { Display } from './Display';
import { CalculatorButton } from './CalculatorButton';
import { SettingsModal } from './SettingsModal';
import { useCalculator } from '../hooks/useCalculator';
import { useMemoryStore } from '../hooks/useMemoryStore';
import { useNotification } from '../hooks/useNotification';
import { styles } from '../utils/iosTheme';
import { ButtonConfig } from '../types/calculator.types';

export const Calculator: React.FC = () => {
  const calculator = useCalculator();
  const memory = useMemoryStore();
  const [settingsVisible, setSettingsVisible] = useState(false);

  // Setup notification system
  useNotification({
    getMemoryContent: () => calculator.getTypedNumbers().join(', '),
    hasMemory: () => calculator.getTypedNumbers().length > 0,
    clearMemory: () => calculator.clearMemory(),
  });

  const handleSaveSettings = (mode: 'date' | 'custom', number: string, threshold: number) => {
    calculator.setForceSettings(mode, number, threshold);
  };

  const handleLongPressZero = () => {
    setSettingsVisible(true);
  };

  // Button configuration matching iOS calculator layout
  const buttonRows: ButtonConfig[][] = [
    // Row 1: AC/C, +/-, %, ÷
    [
      { label: 'C', value: 'clear', type: 'function' },
      { label: '+/-', value: 'toggle', type: 'function' },
      { label: '%', value: 'percent', type: 'function' },
      { label: '÷', value: '÷', type: 'operator' },
    ],
    // Row 2: 7, 8, 9, ×
    [
      { label: '7', value: '7', type: 'number' },
      { label: '8', value: '8', type: 'number' },
      { label: '9', value: '9', type: 'number' },
      { label: '×', value: '×', type: 'operator' },
    ],
    // Row 3: 4, 5, 6, -
    [
      { label: '4', value: '4', type: 'number' },
      { label: '5', value: '5', type: 'number' },
      { label: '6', value: '6', type: 'number' },
      { label: '-', value: '-', type: 'operator' },
    ],
    // Row 4: 1, 2, 3, +
    [
      { label: '1', value: '1', type: 'number' },
      { label: '2', value: '2', type: 'number' },
      { label: '3', value: '3', type: 'number' },
      { label: '+', value: '+', type: 'operator' },
    ],
    // Row 5: 0 (wide), ., =
    [
      { label: '0', value: '0', type: 'number', wide: true },
      { label: '.', value: '.', type: 'number' },
      { label: '=', value: 'equals', type: 'equals' },
    ],
  ];

  const handleButtonPress = (button: ButtonConfig) => {
    switch (button.value) {
      case 'clear':
        calculator.handleClear();
        break;
      case 'toggle':
        calculator.handleToggleSign();
        break;
      case 'percent':
        calculator.handlePercentagePress();
        break;
      case 'equals':
        calculator.handleEquals();
        break;
      case '+':
      case '-':
      case '×':
      case '÷':
        calculator.handleOperatorPress(button.value);
        break;
      default:
        // Number or decimal point
        calculator.handleNumberPress(button.value);
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      <Display value={calculator.currentValue} />

      <View style={styles.buttonGrid}>
        {buttonRows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.buttonRow}>
            {row.map((button, buttonIndex) => (
              <CalculatorButton
                key={`${rowIndex}-${buttonIndex}`}
                label={button.label}
                onPress={() => handleButtonPress(button)}
                onLongPress={button.value === '0' ? handleLongPressZero : undefined}
                type={button.type}
                wide={button.wide}
                isOperatorActive={
                  button.type === 'operator' &&
                  calculator.operation === button.value
                }
              />
            ))}
          </View>
        ))}
      </View>

      <SettingsModal
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        forceMode={calculator.forceMode}
        customNumber={calculator.customNumber}
        multiplicationThreshold={calculator.multiplicationThreshold}
        onSave={handleSaveSettings}
      />
    </SafeAreaView>
  );
};
