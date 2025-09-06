// Caminho: src/screens/ProfileScreen.js
import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Dimensions, 
  TouchableOpacity,
  RefreshControl,
  Animated,
  LinearGradient 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ApiService from '../services/apiService';

const { width } = Dimensions.get('window');

export default function ProfileScreen({ navigation }) {
  const [estatisticas, setEstatisticas] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [animatedValue] = useState(new Animated.Value(0));

  useEffect(() => {
    carregarEstatisticas();
  }, []);

  useEffect(() => {
    if (estatisticas) {
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }
  }, [estatisticas]);

  const carregarEstatisticas = async () => {
    try {
      setLoading(true);
      
      const data = await ApiService.getEstatisticas();
      console.log('Dados recebidos da API:', data);
      
      if (data && typeof data === 'object') {
        setEstatisticas({
          pontuacaoTotal: data.pontuacaoTotal || data.pontos || data.score || 0,
          problemasCorretos: data.problemasCorretos || data.acertos || data.correct || 0,
          problemasResolvidos: data.problemasResolvidos || data.resolvidos || data.total || 0,
          totalProblemas: data.totalProblemas || data.disponveis || data.available || 50,
          categoriaFavorita: data.categoriaFavorita || data.categoria || 'Matemática',
          sequenciaAtual: data.sequenciaAtual || data.streak || 0,
          melhorSequencia: data.melhorSequencia || data.bestStreak || 0,
          tempoMedio: data.tempoMedio || data.avgTime || 0,
          dicasUsadas: data.dicasUsadas || data.hints || 0,
        });
      } else {
        setEstatisticas({
          pontuacaoTotal: 0,
          problemasCorretos: 0,
          problemasResolvidos: 0,
          totalProblemas: 50,
          categoriaFavorita: 'Nenhuma',
          sequenciaAtual: 0,
          melhorSequencia: 0,
          tempoMedio: 0,
          dicasUsadas: 0,
        });
      }

    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
      
      setEstatisticas({
        pontuacaoTotal: 0,
        problemasCorretos: 0,
        problemasResolvidos: 0,
        totalProblemas: 50,
        categoriaFavorita: 'Nenhuma',
        sequenciaAtual: 0,
        melhorSequencia: 0,
        tempoMedio: 0,
        dicasUsadas: 0,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    carregarEstatisticas();
  };

  const calcularPorcentagem = () => {
    if (!estatisticas || estatisticas.problemasResolvidos === 0) return 0;
    return Math.round((estatisticas.problemasCorretos / estatisticas.problemasResolvidos) * 100);
  };

  const calcularNivel = () => {
    if (!estatisticas) return 1;
    return Math.floor(estatisticas.pontuacaoTotal / 50) + 1;
  };

  const getProgressPercentage = () => {
    if (!estatisticas || estatisticas.totalProblemas === 0) return 0;
    return Math.min(100, (estatisticas.problemasResolvidos / estatisticas.totalProblemas) * 100);
  };

  const getNivelTitulo = () => {
    const nivel = calcularNivel();
    if (nivel <= 2) return "Iniciante";
    if (nivel <= 5) return "Matemático Jr.";
    if (nivel <= 10) return "Matemático";
    return "Mestre da Matemática";
  };

  const getNivelCor = () => {
    const nivel = calcularNivel();
    if (nivel <= 2) return ['#4FACFE', '#00F2FE'];
    if (nivel <= 5) return ['#43E97B', '#38F9D7'];
    if (nivel <= 10) return ['#FA709A', '#FEE140'];
    return ['#A8EDEA', '#FED6E3'];
  };

  const getConquistas = () => {
    if (!estatisticas) return [];
    
    const conquistas = [];
    
    // Conquista por começar
    if (estatisticas.problemasResolvidos >= 1) {
      conquistas.push({
        icon: "🎯",
        titulo: "Primeiro Passo",
        descricao: "Resolveu seu primeiro problema!",
        cor: '#4CAF50'
      });
    }

    // Conquista por pontuação
    if (estatisticas.pontuacaoTotal >= 50) {
      conquistas.push({
        icon: "🏆",
        titulo: "Meio Centenário",
        descricao: `Conquistou ${estatisticas.pontuacaoTotal} pontos`,
        cor: '#FF9800'
      });
    }

    if (estatisticas.pontuacaoTotal >= 100) {
      conquistas.push({
        icon: "👑",
        titulo: "Centenário",
        descricao: `${estatisticas.pontuacaoTotal} pontos - Impressionante!`,
        cor: '#9C27B0'
      });
    }
    
    // Conquista por acertos
    if (estatisticas.problemasCorretos >= 1) {
      conquistas.push({
        icon: "✅",
        titulo: "Primeiro Acerto",
        descricao: `Acertou ${estatisticas.problemasCorretos} problema${estatisticas.problemasCorretos !== 1 ? 's' : ''}`,
        cor: '#4CAF50'
      });
    }

    if (estatisticas.problemasCorretos >= 5) {
      conquistas.push({
        icon: "🎖️",
        titulo: "5 Acertos",
        descricao: "Está pegando o jeito!",
        cor: '#2196F3'
      });
    }
    
    // Conquista por percentual
    const percentual = calcularPorcentagem();
    if (percentual >= 50 && estatisticas.problemasResolvidos >= 2) {
      conquistas.push({
        icon: "📊",
        titulo: "Aproveitamento Bom",
        descricao: `${percentual}% de aproveitamento`,
        cor: '#FF5722'
      });
    }
    
    if (percentual >= 80 && estatisticas.problemasResolvidos >= 3) {
      conquistas.push({
        icon: "⭐",
        titulo: "Excelência",
        descricao: `${percentual}% - Parabéns!`,
        cor: '#FFD700'
      });
    }
    
    // Conquista por persistência
    if (estatisticas.problemasResolvidos >= 5) {
      conquistas.push({
        icon: "💪",
        titulo: "Persistente",
        descricao: `${estatisticas.problemasResolvidos} problemas resolvidos`,
        cor: '#795548'
      });
    }

    if (estatisticas.problemasResolvidos >= 10) {
      conquistas.push({
        icon: "🚀",
        titulo: "Dedicado",
        descricao: `${estatisticas.problemasResolvidos} problemas - Incrível!`,
        cor: '#607D8B'
      });
    }
    
    return conquistas;
  };

  const formatarTempo = (segundos) => {
    if (!segundos || segundos === 0) return "N/A";
    const minutos = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return minutos > 0 ? `${minutos}m ${segs}s` : `${segs}s`;
  };

  const getMotivationalMessage = () => {
    if (!estatisticas) return "Carregando...";
    
    if (estatisticas.problemasResolvidos === 0) {
      return "🎯 Que tal resolver seu primeiro problema?";
    }
    
    if (estatisticas.problemasCorretos === 0) {
      return "💪 Continue tentando - cada erro é um aprendizado!";
    }
    
    const percentual = calcularPorcentagem();
    if (percentual === 100) {
      return "🏆 Perfeito! Você está mandando muito bem!";
    }
    
    if (percentual >= 80) {
      return "⭐ Excelente desempenho! Continue assim!";
    }
    
    if (percentual >= 50) {
      return "📈 Bom trabalho! Você está melhorando!";
    }
    
    return "🌟 Cada problema é uma nova oportunidade!";
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerGradient}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Meu Perfil</Text>
        </View>
        
        <View style={styles.loadingContainer}>
          <View style={styles.loadingCard}>
            <Text style={styles.loadingIcon}>⏳</Text>
            <Text style={styles.loadingText}>Carregando seu perfil...</Text>
            <Text style={styles.loadingSubtext}>Buscando suas conquistas</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (!estatisticas) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerGradient}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Meu Perfil</Text>
        </View>
        
        <View style={styles.loadingContainer}>
          <View style={styles.errorCard}>
            <Text style={styles.errorIcon}>❌</Text>
            <Text style={styles.errorText}>Erro ao carregar perfil</Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={carregarEstatisticas}
            >
              <Text style={styles.retryButtonText}>Tentar Novamente</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Gradient */}
      <View style={styles.headerGradient}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#667eea', '#764ba2']}
            tintColor="#667eea"
          />
        }
      >
        {/* Card Principal do Usuário com Gradiente */}
        <Animated.View 
          style={[
            styles.userCardGradient,
            {
              opacity: animatedValue,
              transform: [{
                translateY: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0]
                })
              }]
            }
          ]}
        >
          <View style={styles.userCardContent}>
            <View style={styles.avatarContainerGradient}>
              <Text style={styles.avatarIcon}>👤</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Matemático de Curionópolis</Text>
              <Text style={styles.userLevel}>Nível {calcularNivel()} - {getNivelTitulo()}</Text>
              <View style={styles.userStatsGradient}>
                <Text style={styles.userStatsText}>
                  {estatisticas.pontuacaoTotal} pontos • {calcularPorcentagem()}% de acertos
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Mensagem Motivacional */}
        <View style={styles.motivationalCard}>
          <Text style={styles.motivationalText}>{getMotivationalMessage()}</Text>
        </View>

        {/* Cards de Estatísticas Principais com Gradientes */}
        <View style={styles.mainStatsContainer}>
          <View style={[styles.mainStatCard, styles.pointsCardGradient]}>
            <Text style={styles.mainStatIcon}>🏆</Text>
            <Text style={styles.mainStatValue}>{estatisticas.pontuacaoTotal}</Text>
            <Text style={styles.mainStatLabel}>Pontos</Text>
          </View>
          
          <View style={[styles.mainStatCard, styles.correctCardGradient]}>
            <Text style={styles.mainStatIcon}>✅</Text>
            <Text style={styles.mainStatValue}>{estatisticas.problemasCorretos}</Text>
            <Text style={styles.mainStatLabel}>Acertos</Text>
          </View>
        </View>

        {/* Progresso Geral Melhorado */}
        <View style={styles.progressCardImproved}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressIcon}>📈</Text>
            <Text style={styles.progressTitle}>Progresso Geral</Text>
          </View>
          
          <View style={styles.progressInfo}>
            <Text style={styles.progressText}>
              {estatisticas.problemasResolvidos} de {estatisticas.totalProblemas} problemas resolvidos
            </Text>
            
            <View style={styles.progressBarContainer}>
              <View style={styles.progressBarImproved}>
                <View 
                  style={[
                    styles.progressFillImproved, 
                    { width: `${getProgressPercentage()}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressPercentageImproved}>
                {Math.round(getProgressPercentage())}%
              </Text>
            </View>
            
            <Text style={styles.progressSubtext}>
              Continue resolvendo para chegar a {estatisticas.totalProblemas} problemas!
            </Text>
          </View>
        </View>

        {/* Estatísticas Detalhadas Melhoradas */}
        <View style={styles.detailedStatsImproved}>
          <Text style={styles.sectionTitleImproved}>📊 Suas Estatísticas</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItemImproved}>
              <View style={[styles.statIconContainer, { backgroundColor: '#FF6B35' }]}>
                <Text style={styles.statIconText}>🏆</Text>
              </View>
              <Text style={styles.statValue}>{estatisticas.pontuacaoTotal}</Text>
              <Text style={styles.statLabel}>Pontos</Text>
            </View>
            
            <View style={styles.statItemImproved}>
              <View style={[styles.statIconContainer, { backgroundColor: '#4CAF50' }]}>
                <Text style={styles.statIconText}>✅</Text>
              </View>
              <Text style={styles.statValue}>{estatisticas.problemasCorretos}</Text>
              <Text style={styles.statLabel}>Acertos</Text>
            </View>
            
            <View style={styles.statItemImproved}>
              <View style={[styles.statIconContainer, { backgroundColor: '#2196F3' }]}>
                <Text style={styles.statIconText}>📝</Text>
              </View>
              <Text style={styles.statValue}>{estatisticas.problemasResolvidos}</Text>
              <Text style={styles.statLabel}>Resolvidos</Text>
            </View>
            
            <View style={styles.statItemImproved}>
              <View style={[styles.statIconContainer, { backgroundColor: '#9C27B0' }]}>
                <Text style={styles.statIconText}>📊</Text>
              </View>
              <Text style={styles.statValue}>{calcularPorcentagem()}%</Text>
              <Text style={styles.statLabel}>Aproveitamento</Text>
            </View>
          </View>
        </View>

        {/* Conquistas Melhoradas */}
        <View style={styles.achievementsImproved}>
          <Text style={styles.sectionTitleImproved}>
            🏅 Conquistas ({getConquistas().length})
          </Text>
          
          {getConquistas().length > 0 ? (
            <View style={styles.achievementsGrid}>
              {getConquistas().map((conquista, index) => (
                <View key={`conquista_${index}`} style={styles.achievementItemImproved}>
                  <View style={[styles.achievementIconContainer, { backgroundColor: conquista.cor }]}>
                    <Text style={styles.achievementIconText}>{conquista.icon}</Text>
                  </View>
                  <View style={styles.achievementContent}>
                    <Text style={styles.achievementTitle}>{conquista.titulo}</Text>
                    <Text style={styles.achievementDescription}>{conquista.descricao}</Text>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.noAchievementsImproved}>
              <Text style={styles.noAchievementsIcon}>🎯</Text>
              <Text style={styles.noAchievementsTitle}>Suas primeiras conquistas te esperam!</Text>
              <Text style={styles.noAchievementsText}>
                Resolva problemas para desbloquear medalhas incríveis
              </Text>
            </View>
          )}
        </View>

        {/* Botões de Ação */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={styles.primaryActionButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.primaryActionIcon}>🚀</Text>
            <Text style={styles.primaryActionText}>Resolver Mais Problemas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryActionButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.secondaryActionIcon}>🏠</Text>
            <Text style={styles.secondaryActionText}>Voltar ao Início</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Inspiracional */}
        <View style={styles.footerImproved}>
          <Text style={styles.footerTitle}>Continue sua jornada!</Text>
          <Text style={styles.footerText}>
            A matemática de Curionópolis está esperando por você
          </Text>
          <Text style={styles.footerEmoji}>🌟✨📚</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8FAFC' 
  },
  
  headerGradient: { 
    backgroundColor: '#667eea',
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 16, 
    elevation: 8, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 8,
  },
  
  backButton: { 
    marginRight: 16, 
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)'
  },
  
  backArrow: { 
    fontSize: 24, 
    color: 'white', 
    fontWeight: 'bold' 
  },
  
  headerTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: 'white' 
  },
  
  content: { 
    flex: 1, 
    padding: 20 
  },
  
  userCardGradient: { 
    backgroundColor: '#667eea',
    borderRadius: 24, 
    padding: 24, 
    marginBottom: 16, 
    elevation: 8, 
    shadowColor: '#667eea', 
    shadowOffset: { width: 0, height: 8 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 16,
  },
  
  userCardContent: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  
  avatarContainerGradient: { 
    backgroundColor: 'rgba(255,255,255,0.25)', 
    borderRadius: 35, 
    width: 70, 
    height: 70, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 16,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)'
  },
  
  avatarIcon: { 
    fontSize: 36 
  },
  
  userInfo: { 
    flex: 1 
  },
  
  userName: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: 'white', 
    marginBottom: 6 
  },
  
  userLevel: { 
    fontSize: 16, 
    color: 'rgba(255,255,255,0.9)', 
    marginBottom: 12 
  },
  
  userStatsGradient: { 
    backgroundColor: 'rgba(255,255,255,0.25)', 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    alignSelf: 'flex-start' 
  },
  
  userStatsText: { 
    fontSize: 13, 
    color: 'white', 
    fontWeight: '700' 
  },

  motivationalCard: {
    backgroundColor: '#E8F5E8',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50'
  },

  motivationalText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '600',
    textAlign: 'center'
  },
  
  mainStatsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 20 
  },
  
  mainStatCard: { 
    width: (width - 50) / 2, 
    borderRadius: 20, 
    padding: 24, 
    alignItems: 'center', 
    elevation: 6, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.15, 
    shadowRadius: 12 
  },

  pointsCardGradient: {
    backgroundColor: '#FF6B35'
  },

  correctCardGradient: {
    backgroundColor: '#4CAF50'
  },
  
  mainStatIcon: { 
    fontSize: 36, 
    marginBottom: 12 
  },
  
  mainStatValue: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: 'white', 
    marginBottom: 6 
  },
  
  mainStatLabel: { 
    fontSize: 14, 
    color: 'rgba(255,255,255,0.9)', 
    fontWeight: '600' 
  },
  
  progressCardImproved: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    padding: 24, 
    marginBottom: 20, 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 8 
  },
  
  progressHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  
  progressIcon: { 
    fontSize: 24, 
    marginRight: 12 
  },
  
  progressTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#1F2937' 
  },
  
  progressInfo: { 
    alignItems: 'center' 
  },
  
  progressText: { 
    fontSize: 16, 
    color: '#4B5563', 
    textAlign: 'center', 
    marginBottom: 20,
    fontWeight: '500'
  },
  
  progressBarContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    width: '100%',
    marginBottom: 12
  },
  
  progressBarImproved: { 
    flex: 1, 
    height: 10, 
    backgroundColor: '#E5E7EB', 
    borderRadius: 5, 
    marginRight: 16,
    overflow: 'hidden'
  },
  
  progressFillImproved: { 
    height: '100%', 
    backgroundColor: '#4CAF50', 
    borderRadius: 5,
  },
  
  progressPercentageImproved: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#4CAF50',
    minWidth: 45,
    textAlign: 'right'
  },

  progressSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    fontStyle: 'italic'
  },
  
  sectionTitleImproved: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#1F2937', 
    marginBottom: 16 
  },
  
  detailedStatsImproved: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    padding: 24, 
    marginBottom: 20, 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 8 
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  statItemImproved: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 20
  },

  statIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },

  statIconText: {
    fontSize: 20
  },

  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4
  },

  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500'
  },
  
  achievementsImproved: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    padding: 24, 
    marginBottom: 20, 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 8 
  },

  achievementsGrid: {
    gap: 16
  },

  achievementItemImproved: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4
  },

  achievementIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16
  },

  achievementIconText: {
    fontSize: 18
  },
  
  achievementContent: { 
    flex: 1 
  },
  
  achievementTitle: { 
    fontSize: 15, 
    fontWeight: 'bold', 
    color: '#1F2937', 
    marginBottom: 4 
  },
  
  achievementDescription: { 
    fontSize: 13, 
    color: '#6B7280',
    lineHeight: 18
  },

  noAchievementsImproved: {
    alignItems: 'center',
    paddingVertical: 32
  },

  noAchievementsIcon: {
    fontSize: 48,
    marginBottom: 16
  },

  noAchievementsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center'
  },

  noAchievementsText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20
  },

  actionButtonsContainer: {
    marginBottom: 20,
    gap: 12
  },

  primaryActionButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },

  primaryActionIcon: {
    fontSize: 20,
    marginRight: 12
  },

  primaryActionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white'
  },

  secondaryActionButton: {
    backgroundColor: '#2196F3',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6
  },

  secondaryActionIcon: {
    fontSize: 18,
    marginRight: 8
  },

  secondaryActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white'
  },

  footerImproved: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16
  },

  footerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8
  },

  footerText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 8
  },

  footerEmoji: {
    fontSize: 20,
    letterSpacing: 8
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40
  },

  loadingCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    minWidth: 200
  },

  loadingIcon: {
    fontSize: 48,
    marginBottom: 16
  },

  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8
  },

  loadingSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center'
  },

  errorCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    minWidth: 200
  },

  errorIcon: {
    fontSize: 48,
    marginBottom: 16
  },

  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EF4444',
    marginBottom: 16
  },

  retryButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    elevation: 2,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4
  },

  retryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  }
});