// ==============================================
// CONTAAI 30 - TELA DE RESULTADO DO QUIZ
// ava02/app-contaai30/src/screens/ResultScreen.js
// ==============================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ResultScreen({ route, navigation }) {
  const { 
    correto, 
    problema, 
    respostaUsuario, 
    pontuacao, 
    dicaUsada, 
    tempoUsado 
  } = route.params;

  const formatarTempo = (segundos) => {
    const minutos = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return `${minutos}:${segs.toString().padStart(2, '0')}`;
  };

  const voltarHome = () => {
    navigation.navigate('Home');
  };

  const novoQuiz = () => {
    navigation.navigate('Category');
  };

  const getResultIcon = () => {
    if (correto) return '🎉';
    if (tempoUsado >= 120) return '⏰';
    return '❌';
  };

  const getResultTitle = () => {
    if (correto) return 'Parabéns!';
    if (tempoUsado >= 120) return 'Tempo Esgotado!';
    return 'Que pena!';
  };

  const getResultMessage = () => {
    if (correto) return 'Você acertou o problema!';
    if (tempoUsado >= 120) return 'O tempo acabou antes da resposta.';
    return 'Não foi dessa vez, mas continue tentando!';
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header de Resultado */}
      <View style={[
        styles.resultHeader,
        { backgroundColor: correto ? '#4CAF50' : '#FF5722' }
      ]}>
        <Text style={styles.resultIcon}>{getResultIcon()}</Text>
        <Text style={styles.resultTitle}>{getResultTitle()}</Text>
        <Text style={styles.resultMessage}>{getResultMessage()}</Text>
      </View>

      {/* Pontuação */}
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreTitle}>Sua Pontuação</Text>
        <Text style={[
          styles.scoreValue,
          { color: correto ? '#4CAF50' : '#FF5722' }
        ]}>
          {pontuacao} pontos
        </Text>
        {dicaUsada && (
          <Text style={styles.scoreDetail}>
            (Dica utilizada: -5 pontos)
          </Text>
        )}
      </View>

      {/* Detalhes da Resposta */}
      <View style={styles.answerContainer}>
        <Text style={styles.answerTitle}>📝 Detalhes</Text>
        
        <View style={styles.answerRow}>
          <Text style={styles.answerLabel}>Sua resposta:</Text>
          <Text style={[
            styles.answerValue,
            { color: correto ? '#4CAF50' : '#FF5722' }
          ]}>
            R$ {respostaUsuario}
          </Text>
        </View>

        <View style={styles.answerRow}>
          <Text style={styles.answerLabel}>Resposta correta:</Text>
          <Text style={[styles.answerValue, { color: '#4CAF50' }]}>
            R$ {problema.resposta_correta.toFixed(2).replace('.', ',')}
          </Text>
        </View>

        <View style={styles.answerRow}>
          <Text style={styles.answerLabel}>Tempo utilizado:</Text>
          <Text style={styles.answerValue}>
            {formatarTempo(tempoUsado)}
          </Text>
        </View>

        <View style={styles.answerRow}>
          <Text style={styles.answerLabel}>Dica utilizada:</Text>
          <Text style={styles.answerValue}>
            {dicaUsada ? 'Sim' : 'Não'}
          </Text>
        </View>
      </View>

      {/* Explicação */}
      {!correto && (
        <View style={styles.explanationContainer}>
          <Text style={styles.explanationTitle}>💡 Explicação</Text>
          <Text style={styles.explanationText}>
            {problema.explicacao || 'Continue praticando! A matemática fica mais fácil com a prática.'}
          </Text>
        </View>
      )}

      {/* Curiosidade */}
      {problema.curiosidade && (
        <View style={styles.curiosityContainer}>
          <Text style={styles.curiosityTitle}>🌟 Você Sabia?</Text>
          <Text style={styles.curiosityText}>
            {problema.curiosidade}
          </Text>
        </View>
      )}

      {/* Botões */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={novoQuiz}>
          <Text style={styles.primaryButtonText}>🎯 Novo Quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={voltarHome}>
          <Text style={styles.secondaryButtonText}>🏠 Voltar ao Início</Text>
        </TouchableOpacity>
      </View>

      {/* Motivação */}
      <View style={styles.motivationContainer}>
        <Text style={styles.motivationText}>
          {correto 
            ? "Excelente! Continue assim e torne-se um expert em matemática de Curionópolis!" 
            : "Não desista! Cada erro é uma oportunidade de aprender algo novo."}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  resultHeader: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
  },
  resultIcon: {
    fontSize: 60,
    marginBottom: 10,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  resultMessage: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  scoreContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  scoreTitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  scoreDetail: {
    fontSize: 12,
    color: '#FF5722',
    marginTop: 5,
    fontStyle: 'italic',
  },
  answerContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
  },
  answerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  answerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  answerLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  answerValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  explanationContainer: {
    backgroundColor: '#FFEBEE',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF5722',
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 10,
  },
  explanationText: {
    fontSize: 14,
    color: '#D32F2F',
    lineHeight: 20,
  },
  curiosityContainer: {
    backgroundColor: '#E8F5E8',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  curiosityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
  },
  curiosityText: {
    fontSize: 14,
    color: '#2E7D32',
    lineHeight: 20,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#FF9800',
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 3,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#2196F3',
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  motivationContainer: {
    backgroundColor: '#FFF3CD',
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 15,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  motivationText: {
    fontSize: 14,
    color: '#856404',
    textAlign: 'center',
    lineHeight: 20,
  },
});