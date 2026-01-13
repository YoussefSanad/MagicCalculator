import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  forceMode: 'date' | 'custom';
  customNumber: string;
  multiplicationThreshold: number;
  onSave: (mode: 'date' | 'custom', customNumber: string, threshold: number) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  onClose,
  forceMode,
  customNumber,
  multiplicationThreshold,
  onSave,
}) => {
  const [mode, setMode] = useState<'date' | 'custom'>(forceMode);
  const [number, setNumber] = useState(customNumber);
  const [threshold, setThreshold] = useState(String(multiplicationThreshold));

  const handleSave = () => {
    const thresholdNum = parseInt(threshold) || 4;
    onSave(mode, number, thresholdNum);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Force Settings</Text>

          <View style={styles.section}>
            <Text style={styles.label}>Force Mode</Text>
            <View style={styles.modeSelector}>
              <TouchableOpacity
                style={[
                  styles.modeButton,
                  mode === 'date' && styles.modeButtonActive,
                ]}
                onPress={() => setMode('date')}
              >
                <Text
                  style={[
                    styles.modeButtonText,
                    mode === 'date' && styles.modeButtonTextActive,
                  ]}
                >
                  Today's Date
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modeButton,
                  mode === 'custom' && styles.modeButtonActive,
                ]}
                onPress={() => setMode('custom')}
              >
                <Text
                  style={[
                    styles.modeButtonText,
                    mode === 'custom' && styles.modeButtonTextActive,
                  ]}
                >
                  Custom Number
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {mode === 'custom' && (
            <View style={styles.section}>
              <Text style={styles.label}>Custom Number</Text>
              <TextInput
                style={styles.input}
                value={number}
                onChangeText={setNumber}
                placeholder="Enter number to force"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.label}>Multiplication Count</Text>
            <TextInput
              style={styles.input}
              value={threshold}
              onChangeText={setThreshold}
              placeholder="4"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>
              Number of × operations needed to trigger the force
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoText}>
              {mode === 'date'
                ? `Will display today's date (DDMMYYYY) when ${threshold || '4'}+ multiplications`
                : `Will display "${number || '(empty)'}" when ${threshold || '4'}+ multiplications`}
            </Text>
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: '#1C1C1E',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  modeSelector: {
    flexDirection: 'row',
    gap: 12,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#2C2C2E',
    alignItems: 'center',
  },
  modeButtonActive: {
    backgroundColor: '#FF9F0A',
  },
  modeButtonText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '500',
  },
  modeButtonTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#2C2C2E',
    borderRadius: 10,
    padding: 16,
    fontSize: 18,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#3A3A3C',
  },
  helperText: {
    color: '#666',
    fontSize: 12,
    marginTop: 6,
    fontStyle: 'italic',
  },
  info: {
    backgroundColor: '#2C2C2E',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  infoText: {
    color: '#999',
    fontSize: 13,
    lineHeight: 18,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#2C2C2E',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#FF9F0A',
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});
