import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ApiService from '../services/apiService';

const { width } = Dimensions.get('window');

export default function CategoryScreen({ navigation, route }) {
  const [problemas, setProblemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { categoria } = route.params;

  useEffect(() => {
    carregarProblemas();
  }, []);

  const carregarProblemas = async () => {
    try {
      setLoading(true);
      
      // Como não temos a rota para buscar todos os problemas de uma categoria,
      // vamos simular buscando alguns problemas aleatórios da categoria
      const problemasCarregados = [];
      const numeroProblemas = categoria.total_problemas || 3;
      
      for (let i = 0; i < numeroProblemas; i++) {
        try {
          const problema = await ApiService.getProblemaAleatorio(categoria.nome);
          // Adicionar um ID único se não existir
          problema.id = problema.id || `${categoria.id}_${i + 1}`;
          problemasCarregados.push(problema);
        } catch (error) {
          console.log(`Erro ao carregar problema ${i + 1}:`, error);
          // Continue tentando os outros problemas
        }
      }
      
      setProblemas(problemasCarregados);
      
      if (problemasCarregados.length === 0) {
        Alert.alert(
          'Aviso',
          'Não foi possível carregar problemas desta categoria no momento.',
          [{ text: 'OK' }]
        );
      }
      
    } catch (error) {
      console.error('Erro ao carregar problemas:', error);
      Alert.alert(
        'Erro',
        'Não foi possível carregar os problemas. Verifique sua conexão.',
        [
          { text: 'Tentar Novamente', onPress: carregarProblemas },
          { text: 'Voltar', onPress: () => navigation.goBack() }
        ]
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    carregarProblemas();
  };

  const irParaQuiz = (problema) => {
    navigation.navigate('Quiz', {
      categoria: categoria.nome,
      problema: problema
    });
  };

  const getDifficultyColor = (dificuldade) => {
    switch (dificuldade) {
      case 1: return '#10B981'; // Verde - Fácil
      case 2: return '#F59E0B'; // Amarelo - Médio
      case 3: return '#EF4444'; // Vermelho - Difícil
      default: return '#6B7280'; // Cinza - Indefinido
    }
  };

  const getDifficultyText = (dificuldade) => {
    switch (dificuldade) {
      case 1: return 'Fácil';
      case 2: return 'Médio';
      case 3: return 'Difícil';
      default: return 'N/A';
    }
  };

  const getCategoryColor = () => {
    return categoria.cor || '#3B82F6';
  };

  const renderProblem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.problemCard}
      onPress={() => irParaQuiz(item)}
      activeOpacity={0.7}
    >
      <View style={styles.problemHeader}>
        <Text style={styles.problemNumber}>#{index + 1}</Text>
        <View style={[
          styles.difficultyBadge,
          { backgroundColor: getDifficultyColor(item.dificuldade) }
        ]}>
          <Text style={styles.difficultyText}>
            {getDifficultyText(item.dificuldade)}
          </Text>
        </View>
      </View>
      
      <Text style={styles.problemTitle} numberOfLines={2}>
        {item.titulo || 'Problema de Matemática'}
      </Text>
      
      <Text style={styles.problemPreview} numberOfLines={3}>
        {item.enunciado || 'Clique para ver o problema completo...'}
      </Text>
      
      <View style={styles.problemFooter}>
        <Text style={styles.categoryText}>
          {categoria.icone} {categoria.nome}
        </Text>
        <View style={[styles.startButton, { backgroundColor: getCategoryColor() }]}>
          <Text style={styles.startButtonText}>Resolver →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyTitle}>Nenhum problema encontrado</Text>
      <Text style={styles.emptyMessage}>
        Não conseguimos carregar problemas desta categoria no momento.
      </Text>
      <TouchableOpacity
        style={[styles.retryButton, { backgroundColor: getCategoryColor() }]}
        onPress={carregarProblemas}
      >
        <Text style={styles.retryButtonText}>Tentar Novamente</Text>
      </TouchableOpacity>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingState}>
      <Text style={styles.loadingIcon}>⏳</Text>
      <Text style={styles.loadingTitle}>Carregando problemas...</Text>
      <Text style={styles.loadingMessage}>
        Buscando os melhores desafios de {categoria.nome}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.header, { backgroundColor: getCategoryColor() }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{categoria.nome}</Text>
        </View>
        {renderLoadingState()}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: getCategoryColor() }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>{categoria.icone}</Text>
          <View>
            <Text style={styles.headerTitle}>{categoria.nome}</Text>
            <Text style={styles.headerSubtitle}>
              {problemas.length} problema{problemas.length !== 1 ? 's' : ''} disponível{problemas.length !== 1 ? 'is' : ''}
            </Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>{categoria.descricao}</Text>
      </View>

      {/* Problems List */}
      {problemas.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={problemas}
          keyExtractor={(item, index) => item.uniqueKey || `problema_${item.id}_${index}_${Math.random()}`}
          renderItem={renderProblem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[getCategoryColor()]}
              tintColor={getCategoryColor()}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    elevation: 4,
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
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  descriptionContainer: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  listContainer: {
    padding: 16,
  },
  problemCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  problemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  problemNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6B7280',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  problemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  problemPreview: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  problemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  startButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  startButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loadingIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  loadingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  loadingMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
});