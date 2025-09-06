import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ApiService from '../services/apiService';

export default function QuizScreen({ navigation, route }) {
  const [problema, setProblema] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [respostaTexto, setRespostaTexto] = useState('');
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutos por pergunta
  const [mostrarDica, setMostrarDica] = useState(false);
  const [dicaUsada, setDicaUsada] = useState(false);
  const timerRef = useRef(null);

  const { categoria, problema: problemaPassado } = route.params;

  useEffect(() => {
    carregarProblema();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!loading && problema) {
      iniciarTimer();
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [loading, problema]);

  const carregarProblema = async () => {
    try {
      setLoading(true);
      let problemaData;

      if (problemaPassado) {
        problemaData = problemaPassado;
      } else {
        problemaData = await ApiService.getProblemaAleatorio(categoria);
      }

      // Verificar se o problema tem alternativas, se não, gerar algumas baseadas na resposta
      if (!problemaData.alternativas || problemaData.alternativas.length === 0) {
        problemaData.alternativas = gerarAlternativas(problemaData.resposta_correta);
      }

      setProblema(problemaData);
    } catch (error) {
      console.error('Erro ao carregar problema:', error);
      Alert.alert(
        'Erro',
        'Não foi possível carregar o problema.',
        [
          { text: 'Tentar Novamente', onPress: carregarProblema },
          { text: 'Voltar', onPress: () => navigation.goBack() }
        ]
      );
    } finally {
      setLoading(false);
    }
  };

  // Função para gerar alternativas quando não existirem
  const gerarAlternativas = (respostaCorreta) => {
    const resposta = respostaCorreta.toString();
    const alternativas = [resposta];
    
    // Se for um número, gerar variações numéricas
    if (!isNaN(resposta)) {
      const num = parseFloat(resposta);
      alternativas.push((num + 1).toString());
      alternativas.push((num - 1).toString());
      alternativas.push((num * 2).toString());
    } else {
      // Se for texto, gerar algumas alternativas genéricas
      alternativas.push('Não há resposta correta');
      alternativas.push('Dados insuficientes');
      alternativas.push('Impossível calcular');
    }

    // Embaralhar as alternativas
    return alternativas.sort(() => Math.random() - 0.5);
  };

  const iniciarTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    setTimeLeft(120);
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timerRef.current);
          finalizarQuiz(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft > 90) return '#10B981';
    if (timeLeft > 30) return '#F59E0B';
    return '#EF4444';
  };

  const getCategoryColor = () => {
    const cores = {
      'Transporte': '#3B82F6',
      'Comércio Local': '#10B981',
      'Agricultura': '#F59E0B',
      'Economia Doméstica': '#EF4444',
      'Mineração': '#8B5CF6',
      'Educação': '#06B6D4'
    };
    return cores[categoria] || '#6B7280';
  };

  const toggleDica = () => {
    if (!dicaUsada) {
      setDicaUsada(true);
    }
    setMostrarDica(!mostrarDica);
  };

  const finalizarQuiz = (timeout = false) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    if (timeout) {
      Alert.alert(
        '⏰ Tempo Esgotado!',
        'O tempo para resolver este problema acabou.',
        [
          { text: 'Nova Pergunta', onPress: proximaPergunta },
          { text: 'Voltar', onPress: () => navigation.goBack() }
        ]
      );
    }
  };

  const proximaPergunta = () => {
    setSelectedOption(null);
    setRespostaTexto('');
    setMostrarDica(false);
    setDicaUsada(false);
    carregarProblema();
  };

  const enviarResposta = async () => {
    try {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      const tempoGasto = 120 - timeLeft;
      const respostaFinal = selectedOption || respostaTexto;
      const acertou = respostaFinal.toString().toLowerCase() === problema.resposta_correta.toString().toLowerCase();

      const dadosResposta = {
        problema_id: problema.id,
        resposta: respostaFinal,
        correta: acertou,
        tempo_gasto: tempoGasto,
        dica_usada: dicaUsada,
        categoria: categoria,
        timestamp: new Date().toISOString()
      };

      await ApiService.salvarResposta(dadosResposta);

      Alert.alert(
        acertou ? '🎉 Parabéns!' : '😔 Que pena!',
        acertou
          ? `Resposta correta!\n\nTempo: ${formatTime(tempoGasto)}\nDica usada: ${dicaUsada ? 'Sim' : 'Não'}\n\n${problema.explicacao || ''}`
          : `Resposta incorreta.\n\nResposta correta: ${problema.resposta_correta}\n\n${problema.explicacao || ''}`,
        [
          { text: 'Próxima Pergunta', onPress: proximaPergunta },
          { text: 'Voltar ao Menu', onPress: () => navigation.navigate('Home') }
        ]
      );

    } catch (error) {
      console.error('Erro ao salvar resposta:', error);
      Alert.alert('Erro', 'Erro ao salvar resposta, mas você pode continuar.');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingIcon}>🧮</Text>
          <Text style={styles.loadingText}>Carregando problema...</Text>
          <Text style={styles.loadingSubtext}>Preparando um desafio de {categoria}</Text>
          <ActivityIndicator size="large" color="#3B82F6" style={{ marginTop: 20 }} />
        </View>
      </SafeAreaView>
    );
  }

  if (!problema) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.emptyIcon}>❌</Text>
          <Text style={styles.loadingText}>Problema não encontrado</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={carregarProblema}
          >
            <Text style={styles.retryButtonText}>Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const temAlternativas = problema.alternativas && problema.alternativas.length > 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header com Timer */}
      <View style={[styles.headerBar, { backgroundColor: getCategoryColor() }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (timerRef.current) {
              clearInterval(timerRef.current);
            }
            navigation.goBack();
          }}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quiz - {categoria}</Text>
      </View>

      {/* Category Header com Timer */}
      <View style={[styles.categoryHeader, { backgroundColor: getCategoryColor() }]}>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryName}>{categoria}</Text>
        </View>
        <View style={[styles.timerContainer, { backgroundColor: getTimerColor() }]}>
          <Text style={styles.timerIcon}>⏱️</Text>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>
      </View>

      <ScrollView style={styles.contentScroll}>
        {/* Título do Problema */}
        <View style={styles.problemTitleContainer}>
          <Text style={styles.problemTitle}>
            {problema.titulo || 'Problema de Matemática'}
          </Text>
        </View>

        {/* Enunciado */}
        <View style={styles.problemCard}>
          <Text style={styles.problemText}>{problema.enunciado}</Text>

          {problema.contexto && (
            <View style={styles.contextBadge}>
              <Text style={styles.contextIcon}>ℹ️</Text>
              <Text style={styles.contextText}>{problema.contexto}</Text>
            </View>
          )}

          {/* Botão da Dica */}
          {problema.dica && (
            <View style={styles.dicaContainer}>
              <TouchableOpacity
                style={[styles.dicaButton, { backgroundColor: getCategoryColor() }]}
                onPress={toggleDica}
                activeOpacity={0.8}
              >
                <Text style={styles.dicaButtonText}>
                  {mostrarDica ? '🙈 Esconder Dica' : '💡 Ver Dica'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Dica exibida */}
        {mostrarDica && problema.dica && (
          <View style={styles.dicaExibida}>
            <Text style={styles.dicaExibidaIcon}>💡</Text>
            <Text style={styles.dicaExibidaText}>{problema.dica}</Text>
          </View>
        )}

        {/* Alternativas ou Campo de Texto */}
        <View style={styles.answersSection}>
          <Text style={styles.answersTitle}>
            {temAlternativas ? 'Escolha a resposta correta:' : 'Digite sua resposta:'}
          </Text>

          {temAlternativas ? (
            // Múltipla escolha
            problema.alternativas.map((alternativa, index) => {
              const letters = ['A', 'B', 'C', 'D'];
              const letter = letters[index];
              const isSelected = selectedOption === alternativa;
              
              return (
                <TouchableOpacity
                  key={`alternativa_${index}_${alternativa}`}
                  style={[
                    styles.answerOption,
                    isSelected && [styles.answerSelected, { borderColor: getCategoryColor() }]
                  ]}
                  onPress={() => setSelectedOption(alternativa)}
                  activeOpacity={0.7}
                >
                  <View style={[
                    styles.answerLetter,
                    { backgroundColor: isSelected ? getCategoryColor() : '#F3F4F6' }
                  ]}>
                    <Text style={[
                      styles.answerLetterText,
                      { color: isSelected ? 'white' : '#6B7280' }
                    ]}>
                      {letter}
                    </Text>
                  </View>
                  <Text style={[
                    styles.answerText,
                    {
                      color: isSelected ? getCategoryColor() : '#374151',
                      fontWeight: isSelected ? '600' : '400'
                    }
                  ]}>
                    {alternativa}
                  </Text>
                </TouchableOpacity>
              );
            })
          ) : (
            // Resposta aberta
            <View style={styles.textInputContainer}>
              <TextInput
                style={styles.textInput}
                value={respostaTexto}
                onChangeText={setRespostaTexto}
                placeholder="Digite sua resposta aqui..."
                placeholderTextColor="#9CA3AF"
                multiline={false}
              />
            </View>
          )}
        </View>

        {/* Botão Confirmar */}
        {(selectedOption !== null || respostaTexto.trim() !== '') && (
          <TouchableOpacity
            style={[styles.confirmButton, { backgroundColor: getCategoryColor() }]}
            onPress={enviarResposta}
            activeOpacity={0.8}
          >
            <Text style={styles.confirmText}>Confirmar Resposta</Text>
            <Text style={styles.confirmIcon}>✓</Text>
          </TouchableOpacity>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    marginRight: 16,
    padding: 8,
  },
  backArrow: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  timerContainer: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  timerIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  timerText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  contentScroll: {
    flex: 1,
  },
  problemTitleContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  problemTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 28,
  },
  problemCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 20,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  problemText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
    textAlign: 'justify',
  },
  contextBadge: {
    backgroundColor: '#EBF8FF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  contextIcon: {
    fontSize: 16,
    marginRight: 8,
    marginTop: 1,
  },
  contextText: {
    fontSize: 13,
    color: '#1E40AF',
    fontStyle: 'italic',
    flex: 1,
    lineHeight: 18,
  },
  dicaContainer: {
    marginTop: 12,
    alignItems: 'center',
  },
  dicaButton: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dicaButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dicaExibida: {
    backgroundColor: '#F0F9FF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: '#0EA5E9',
  },
  dicaExibidaIcon: {
    fontSize: 18,
    marginRight: 8,
    marginTop: 2,
  },
  dicaExibidaText: {
    fontSize: 14,
    color: '#0C4A6E',
    flex: 1,
    lineHeight: 20,
    fontWeight: '500',
  },
  answersSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  answersTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 16,
  },
  answerOption: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  answerSelected: {
    elevation: 4,
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  answerLetter: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  answerLetterText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  answerText: {
    fontSize: 16,
    flex: 1,
  },
  textInputContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  textInput: {
    fontSize: 16,
    padding: 16,
    color: '#374151',
    minHeight: 50,
  },
  confirmButton: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  confirmText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  confirmIcon: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loadingIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 18,
    color: '#4B5563',
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    marginTop: 20,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 20,
  },
});