// ==============================================
// CONTAAI 30 - COMPONENTE BOTÃO DE DICA
// ava02/app-contaai30/src/components/DicaButton.js
// ==============================================

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function DicaButton({ onPress, disabled, cor }) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: disabled ? '#ccc' : cor },
        disabled && styles.disabled
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>
        💡 {disabled ? 'Dica Usada' : 'Dica (-5 pts)'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});