import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const buttonSize = (width - 60) / 4; // 4 buttons per row with 12px gaps and 20px padding

export const colors = {
  background: '#000000',
  numberButton: '#333333',
  operatorButton: '#FF9F0A',
  functionButton: '#A5A5A5',
  displayText: '#FFFFFF',
  pressedOverlay: 'rgba(255, 255, 255, 0.3)',
};

export const typography = {
  displaySize: 80,
  displaySizeSmall: 60,
  displaySizeTiny: 40,
  buttonTextNumber: 38,
  buttonTextOperator: 32,
  buttonTextFunction: 28,
};

export const layout = {
  buttonSize,
  buttonGap: 12,
  screenPadding: 20,
  displayPadding: 30,
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
    paddingBottom: layout.screenPadding,
  },
  displayContainer: {
    paddingHorizontal: layout.displayPadding,
    paddingVertical: 20,
    minHeight: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  displayText: {
    color: colors.displayText,
    fontSize: typography.displaySize,
    fontWeight: '200',
    textAlign: 'right',
  },
  buttonGrid: {
    paddingHorizontal: layout.screenPadding,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: layout.buttonGap,
  },
  button: {
    width: buttonSize,
    height: buttonSize,
    borderRadius: buttonSize / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: layout.buttonGap,
  },
  buttonWide: {
    width: buttonSize * 2 + layout.buttonGap,
    borderRadius: buttonSize / 2,
    alignItems: 'flex-start',
    paddingLeft: layout.screenPadding + 10,
  },
  buttonText: {
    fontSize: typography.buttonTextNumber,
    fontWeight: '400',
  },
  numberButton: {
    backgroundColor: colors.numberButton,
  },
  operatorButton: {
    backgroundColor: colors.operatorButton,
  },
  functionButton: {
    backgroundColor: colors.functionButton,
  },
});
