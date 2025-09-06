// Caminho: src/screens/HomeScreen.js

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  SafeAreaView,
  Alert,
  Image,
} from 'react-native';
import ApiService from '../services/apiService';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [curiosidades, setCuriosidades] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [curiosidadeExpandida, setCuriosidadeExpandida] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carregar dados da API ao iniciar
  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      setLoading(true);
      const [curiosidadesData, categoriasData] = await Promise.all([
        ApiService.getCuriosidades(),
        ApiService.getCategorias(),
      ]);
      setCuriosidades(curiosidadesData || []);
      setCategorias(categoriasData || []);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  const irParaQuizAleatorio = (categoria) => {
    navigation.navigate('Quiz', { categoria: categoria.nome });
  };

  const irParaPerfil = () => {
    navigation.navigate('Profile');
  };

  const toggleCuriosidade = (id) => {
    setCuriosidadeExpandida(curiosidadeExpandida === id ? null : id);
  };

  // Funções para cores e ícones dinâmicos de categorias
  const getCategoryColor = (categoria) => {
    const cores = {
      'Transporte': '#6366F1',
      'Comércio Local': '#FF6B35',
      'Agricultura': '#F59E0B',
      'Economia Doméstica': '#43A047',
      'Mineração': '#8E24AA',
      'Educação': '#06B6D4'
    };
    return cores[categoria] || '#FF6B35';
  };

  const getCategoryIcon = (categoria) => {
    const icones = {
      'Transporte': '🚐',
      'Comércio Local': '🛒',
      'Agricultura': '🌾',
      'Economia Doméstica': '🏠',
      'Mineração': '⛏️',
      'Educação': '📚'
    };
    return icones[categoria] || '📊';
  };

  // Renderiza cada curiosidade
  const renderCuriosidade = ({ item, index }) => (
    <TouchableOpacity
      style={[
        styles.curiosidadeCard,
        curiosidadeExpandida === index && styles.curiosidadeExpandida,
      ]}
      onPress={() => setCuriosidadeExpandida(curiosidadeExpandida === index ? null : index)}
      activeOpacity={0.8}
    >
      {/* Linha do título + toggle */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Text style={[styles.curiosidadeTitle, { flex: 1 }]}>{item.titulo}</Text>
        <Text style={styles.curiosidadeToggle}>
          {curiosidadeExpandida === index ? '−' : '+'}
        </Text>
      </View>

      {/* Conteúdo expandido, só aparece se o card estiver expandido */}
      {curiosidadeExpandida === index && (
        <Text style={styles.curiosidadeContent}>
          {item.conteudo}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/ico.png')}
          style={styles.headerLogo}
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Top Section: Perfil e Desafio */}
        <View style={styles.topSection}>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={irParaPerfil}
            activeOpacity={0.8}
          >
            <Text style={styles.profileIcon}>👤</Text>
            <View style={styles.profileTextContainer}>
              <Text style={styles.profileTitle}>Meu Perfil</Text>
              <Text style={styles.profileSubtitle}>Veja suas conquistas</Text>
            </View>
            <Text style={styles.profileArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.desafioCard}
            onPress={() => {
              if (categorias.length > 0) {
                const categoriaAleatoria = categorias[Math.floor(Math.random() * categorias.length)];
                irParaQuizAleatorio(categoriaAleatoria);
              }
            }}
            activeOpacity={0.8}
          >
            <View style={styles.desafioHeader}>
              <Text style={styles.desafioIcon}>🏆</Text>
              <Text style={styles.desafioLabel}>Desafio do Dia</Text>
            </View>
            <Text style={styles.desafioTitulo}>Problema Aleatório</Text>
            <View style={styles.desafioMeta}>
              <Text style={styles.desafioDificuldade}>⚡ Médio</Text>
              <Text style={styles.desafioPontos}>💰 200 pts</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Curiosidades de Curionópolis */}
        {curiosidades.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🌟</Text>
              <Text style={styles.sectionTitle}>Curiosidades de Curionópolis</Text>
            </View>
            <FlatList
              data={curiosidades}
              renderItem={renderCuriosidade}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.curiosidadesList}
            />
          </View>
        )}

        {/* Categorias */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>📚</Text>
            <Text style={styles.sectionTitle}>Escolha uma Categoria</Text>
          </View>
          <View style={styles.categoriesContainer}>
            {categorias.map((cat, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.categoryCard, { backgroundColor: getCategoryColor(cat.nome) }]}
                onPress={() => irParaQuizAleatorio(cat)}
                activeOpacity={0.8}
              >
                <Text style={styles.categoryIcon}>{getCategoryIcon(cat.nome)}</Text>
                <Text style={styles.categoryName}>{cat.nome}</Text>
                <Text style={styles.categoryDescription}>
                  {cat.total_problemas || 'Vários'} problema{cat.total_problemas !== 1 ? 's' : ''}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Footer Fixo */}
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <Text style={styles.footerText}>
          ContaAí 30 - Matemática da nossa terra
        </Text>
        <Text style={styles.footerSubtext}>Curionópolis - Pará ❤️</Text>
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  headerLogo: {
    width: 250,    // Aumentei a largura
    height: 250,   // Aumentei a altura
    marginBottom: 4,
    resizeMode: 'contain',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 2 },
  headerSubtitle: { fontSize: 12, color: 'white', opacity: 0.9 },
  content: { flex: 1 },
  topSection: { paddingHorizontal: 20, paddingVertical: 16 },
  profileButton: {
    backgroundColor: '#2196F3',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  profileIcon: { fontSize: 24, marginRight: 12 },
  profileTextContainer: { flex: 1 },
  profileTitle: { fontSize: 16, fontWeight: 'bold', color: 'white', marginBottom: 2 },
  profileSubtitle: { fontSize: 12, color: 'white', opacity: 0.9 },
  profileArrow: { fontSize: 18, color: 'white', fontWeight: 'bold' },
  desafioCard: {
    backgroundColor: '#6366F1',
    borderRadius: 20,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  desafioHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  desafioIcon: { fontSize: 20, marginRight: 8 },
  desafioLabel: { fontSize: 12, color: 'white', opacity: 0.9, textTransform: 'uppercase', fontWeight: '600' },
  desafioTitulo: { fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 12 },
  desafioMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  desafioDificuldade: { fontSize: 12, color: 'white', opacity: 0.9 },
  desafioPontos: { fontSize: 12, color: 'white', fontWeight: 'bold' },
  section: { paddingVertical: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 },
  sectionIcon: { fontSize: 18, marginRight: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#374151' },
  curiosidadesList: { paddingLeft: 20 },
  curiosidadeCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    width: width * 0.75,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#FBBF24',
  },
  curiosidadeExpandida: { width: width * 0.85 },
  curiosidadeHeader: { flexDirection: 'row', alignItems: 'center' },
  curiosidadeIcon: { fontSize: 16, marginRight: 8 },
  curiosidadeTitle: { fontSize: 14, fontWeight: 'bold', color: '#1F2937', flex: 1 },
  curiosidadeToggle: { fontSize: 20, color: '#FBBF24', fontWeight: 'bold' },
  curiosidadeContent: { fontSize: 12, color: '#4B5563', lineHeight: 18, marginTop: 8 },
  categoriesContainer: { paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: {
    width: (width - 50) / 2,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    minHeight: 140,
  },
  categoryIcon: { fontSize: 32, marginBottom: 8 },
  categoryName: { fontSize: 14, fontWeight: 'bold', color: 'white', marginBottom: 4, textAlign: 'center' },
  categoryDescription: { fontSize: 10, color: 'white', opacity: 0.9, textAlign: 'center', lineHeight: 14 },
  footer: {
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    paddingBottom: 50,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  footerText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
  },
  footerSubtext: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
  },
});
