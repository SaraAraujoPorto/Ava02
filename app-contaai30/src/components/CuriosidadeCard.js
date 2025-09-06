// ==============================================
// CONTAAI 30 - COMPONENTE CARD DE CURIOSIDADES
// ava02/app-contaai30/src/components/CuriosidadeCard.js
// ==============================================

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function CuriosidadeCard({ curiosidade }) {
  return (
    <View style={styles.card}>
      <Text style={styles.categoria}>{curiosidade.categoria}</Text>
      <Text style={styles.titulo}>{curiosidade.titulo}</Text>
      <Text style={styles.conteudo} numberOfLines={3}>
        {curiosidade.conteudo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    width: width * 0.8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  categoria: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4CAF50',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  conteudo: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});