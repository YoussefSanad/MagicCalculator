import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { styles, typography } from '../utils/iosTheme';

interface DisplayProps {
  value: string;
}

export const Display: React.FC<DisplayProps> = ({ value }) => {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Fade animation when value changes
    opacity.setValue(0);
    Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  }, [value]);

  // Auto-scale font size based on number of digits
  const getFontSize = (): number => {
    const length = value.replace(/[.-]/g, '').length;

    if (length <= 6) {
      return typography.displaySize;
    } else if (length <= 9) {
      return typography.displaySizeSmall;
    } else {
      return typography.displaySizeTiny;
    }
  };

  return (
    <View style={styles.displayContainer}>
      <Animated.Text
        style={[
          styles.displayText,
          { opacity, fontSize: getFontSize() },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.5}
      >
        {value}
      </Animated.Text>
    </View>
  );
};
