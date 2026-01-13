import React, { useRef } from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle, Animated } from 'react-native';
import { colors, typography, styles as themeStyles } from '../utils/iosTheme';
import { ButtonType } from '../types/calculator.types';

interface CalculatorButtonProps {
  label: string;
  onPress: () => void;
  onLongPress?: () => void;
  type: ButtonType;
  wide?: boolean;
  isOperatorActive?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const CalculatorButton: React.FC<CalculatorButtonProps> = ({
  label,
  onPress,
  onLongPress,
  type,
  wide = false,
  isOperatorActive = false,
}) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0.7,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const getButtonStyle = (): ViewStyle[] => {
    const styles: ViewStyle[] = [themeStyles.button];

    if (wide) {
      styles.push(themeStyles.buttonWide);
    }

    switch (type) {
      case 'number':
      case 'equals':
        styles.push(themeStyles.numberButton);
        break;
      case 'operator':
        styles.push(themeStyles.operatorButton);
        // Highlight active operator (white background, black text)
        if (isOperatorActive) {
          styles.push({ backgroundColor: colors.displayText });
        }
        break;
      case 'function':
        styles.push(themeStyles.functionButton);
        break;
    }

    return styles;
  };

  const getTextStyle = (): TextStyle => {
    const textStyles: TextStyle = {
      ...themeStyles.buttonText,
      color: type === 'function' ? '#000000' : colors.displayText,
    };

    // Active operator has black text
    if (type === 'operator' && isOperatorActive) {
      textStyles.color = '#000000';
    }

    // Adjust font size based on label length
    if (label.length > 1 && label !== '0') {
      textStyles.fontSize = typography.buttonTextFunction;
    }

    return textStyles;
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[getButtonStyle(), { transform: [{ scale }], opacity }]}
    >
      <Text style={getTextStyle()}>{label}</Text>
    </AnimatedPressable>
  );
};
