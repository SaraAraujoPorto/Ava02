// ==============================================
// CONTAAI 30 - CONSTANTES DA APLICAÇÃO
// ava02/app-contaai30/src/constants/constants.js
// ==============================================

export const CORES = {
  // Cores das categorias
  feira: '#FF6B35',
  transporte: '#6366F1',
  festa: '#8E24AA',
  casa: '#43A047',
  comercio: '#FF6B35',
  agricultura: '#4CAF50',
  
  // Cores do sistema
  primary: '#4CAF50',
  secondary: '#2196F3',
  accent: '#FF6B35',
  warning: '#F59E0B',
  error: '#EF4444',
  success: '#10B981',
  
  // Cores neutras
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Cores de fundo
  background: '#F8FAFC',
  surface: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.5)'
};

export const ICONES = {
  // Ícones das categorias
  feira: '🛒',
  transporte: '🚐',
  festa: '🎉',
  casa: '🏠',
  comercio: '🏪',
  agricultura: '🌱',
  
  // Ícones do sistema
  home: '🏠',
  user: '👤',
  trophy: '🏆',
  star: '⭐',
  fire: '🔥',
  target: '🎯',
  chart: '📊',
  lightbulb: '💡',
  clock: '⏰',
  check: '✅',
  location: '📍',
  refresh: '🔄',
  arrow: '→',
  back: '←',
  close: '✕',
  
  // Estados da aplicação
  loading: '⏳',
  error: '❌',
  success: '✅',
  warning: '⚠️',
  info: 'ℹ️',
  
  // Curiosidades e outros
  book: '📚',
  sparkles: '✨',
  heart: '❤️',
  smile: '😊',
  thinking: '🤔',
  celebration: '🎉'
};

export const getCategoryColor = (nomeCategoria) => {
  if (!nomeCategoria) return CORES.primary;
  
  const nome = nomeCategoria.toLowerCase();
  
  if (nome.includes('feira') || nome.includes('comércio') || nome.includes('comercio')) {
    return CORES.feira;
  }
  if (nome.includes('transporte')) {
    return CORES.transporte;
  }
  if (nome.includes('festa')) {
    return CORES.festa;
  }
  if (nome.includes('casa')) {
    return CORES.casa;
  }
  if (nome.includes('agricultura')) {
    return CORES.agricultura;
  }
  
  return CORES.primary;
};

export const getCategoryIcon = (nomeCategoria) => {
  if (!nomeCategoria) return ICONES.book;
  
  const nome = nomeCategoria.toLowerCase();
  
  if (nome.includes('feira') || nome.includes('comércio') || nome.includes('comercio')) {
    return ICONES.feira;
  }
  if (nome.includes('transporte')) {
    return ICONES.transporte;
  }
  if (nome.includes('festa')) {
    return ICONES.festa;
  }
  if (nome.includes('casa')) {
    return ICONES.casa;
  }
  if (nome.includes('agricultura')) {
    return ICONES.agricultura;
  }
  
  return ICONES.book;
};

export const getCategoryDescription = (nomeCategoria) => {
  if (!nomeCategoria) return 'Problemas matemáticos diversos';
  
  const nome = nomeCategoria.toLowerCase();
  
  if (nome.includes('feira') || nome.includes('comércio') || nome.includes('comercio')) {
    return 'Problemas sobre compras, vendas e troco';
  }
  if (nome.includes('transporte')) {
    return 'Cálculos de tempo, velocidade e rotas';
  }
  if (nome.includes('festa')) {
    return 'Organização de eventos locais';
  }
  if (nome.includes('casa')) {
    return 'Medidas, áreas e materiais';
  }
  if (nome.includes('agricultura')) {
    return 'Matemática aplicada à produção rural';
  }
  
  return 'Problemas matemáticos diversos';
};

// Dados de exemplo para quando a API não estiver disponível
export const DADOS_EXEMPLO = {
  curiosidades: [
    {
      id: 1,
      titulo: "História de Curionópolis",
      conteudo: "Curionópolis foi fundada em 1988 e recebeu seu nome em homenagem ao padre italiano Aristides Camio, conhecido como Padre Curio. A cidade surgiu durante o período da mineração na Serra Pelada."
    },
    {
      id: 2,
      titulo: "Localização Estratégica",
      conteudo: "A cidade está localizada na região sudeste do Pará, próxima aos grandes centros de mineração. Fica a cerca de 90km de Parauapebas, facilitando o transporte de mercadorias e pessoas."
    },
    {
      id: 3,
      titulo: "Economia Local",
      conteudo: "Além da mineração, Curionópolis tem forte economia baseada na agricultura e pecuária. A cidade é conhecida pela produção de frutas tropicais e criação de gado."
    }
  ],
  
  categorias: [
    {
      id: 'transporte',
      nome: 'Transporte',
      total_problemas: 5,
      descricao: 'Cálculos de tempo, velocidade e rotas'
    },
    {
      id: 'feira',
      nome: 'Feira e Comércio',
      total_problemas: 4,
      descricao: 'Problemas sobre compras, vendas e troco'
    },
    {
      id: 'casa',
      nome: 'Casa e Construção',
      total_problemas: 3,
      descricao: 'Medidas, áreas e materiais'
    },
    {
      id: 'agricultura',
      nome: 'Agricultura',
      total_problemas: 3,
      descricao: 'Matemática aplicada à produção rural'
    }
  ],
  
  problemas: {
    transporte: [
      {
        id: 1,
        titulo: 'Van para Parauapebas',
        enunciado: 'A van sai de Curionópolis às 6h00 com destino a Parauapebas. A distância é de 90km e a velocidade média é de 60km/h. Há 3 paradas de 10 minutos cada. A que horas a van chega em Parauapebas?',
        dificuldade: 2,
        resposta_correta: '8h00',
        explicacao: 'Tempo de viagem: 90km ÷ 60km/h = 1h30min. Paradas: 3 × 10min = 30min. Total: 1h30min + 30min = 2h. Chegada: 6h00 + 2h = 8h00.',
        dica: 'Calcule primeiro o tempo da viagem sem paradas, depois adicione o tempo das paradas.'
      },
      {
        id: 2,
        titulo: 'Ônibus Municipal',
        enunciado: 'O ônibus municipal faz o percurso centro-periferia em 25 minutos. Se ele sai às 7h15, a que horas chega ao destino?',
        dificuldade: 1,
        resposta_correta: '7h40',
        explicacao: '7h15 + 25 minutos = 7h40',
        dica: 'Some o tempo de partida com a duração da viagem.'
      }
    ],
    feira: [
      {
        id: 3,
        titulo: 'Compras na Feira',
        enunciado: 'Maria foi à feira com R$ 50,00. Comprou 3 kg de tomate a R$ 4,00 o quilo, 2 kg de cebola a R$ 3,50 o quilo e 1 kg de batata a R$ 2,00. Quanto ela gastou no total?',
        dificuldade: 2,
        resposta_correta: '21',
        explicacao: 'Tomate: 3 × R$ 4,00 = R$ 12,00. Cebola: 2 × R$ 3,50 = R$ 7,00. Batata: 1 × R$ 2,00 = R$ 2,00. Total: R$ 12,00 + R$ 7,00 + R$ 2,00 = R$ 21,00',
        dica: 'Multiplique a quantidade pelo preço de cada item e depois some tudo.'
      }
    ],
    casa: [
      {
        id: 4,
        titulo: 'Pintura da Casa',
        enunciado: 'João quer pintar uma parede retangular de 4 metros de largura por 3 metros de altura. Se 1 lata de tinta pinta 6 m², quantas latas ele precisa comprar?',
        dificuldade: 2,
        resposta_correta: '2',
        explicacao: 'Área da parede: 4m × 3m = 12m². Latas necessárias: 12m² ÷ 6m² = 2 latas',
        dica: 'Primeiro calcule a área da parede, depois divida pela área que cada lata pinta.'
      }
    ],
    agricultura: [
      {
        id: 5,
        titulo: 'Plantio de Milho',
        enunciado: 'Um agricultor planta milho em um terreno retangular de 100m × 80m. Se ele planta 4 sementes por metro quadrado, quantas sementes ele usará no total?',
        dificuldade: 2,
        resposta_correta: '32000',
        explicacao: 'Área do terreno: 100m × 80m = 8.000m². Sementes: 8.000m² × 4 sementes/m² = 32.000 sementes',
        dica: 'Calcule a área total do terreno e multiplique pela quantidade de sementes por metro quadrado.'
      }
    ]
  },
  
  estatisticas: {
    pontuacaoTotal: 250,
    problemasCorretos: 8,
    problemasResolvidos: 12,
    totalProblemas: 15,
    categoriaFavorita: 'Transporte',
    sequenciaAtual: 3,
    melhorSequencia: 5
  }
};

// Configurações da aplicação
export const CONFIGURACOES = {
  // Timer do quiz em segundos (5 minutos)
  TEMPO_QUIZ: 300,
  
  // Pontuação
  PONTOS_POR_DIFICULDADE: {
    1: 10,
    2: 20,
    3: 30
  },
  DESCONTO_DICA: 5,
  
  // Níveis
  PONTOS_POR_NIVEL: 100,
  TITULOS_NIVEL: {
    1: "Iniciante",
    2: "Matemático Jr.",
    3: "Matemático",
    4: "Especialista",
    5: "Mestre da Matemática"
  },
  
  // Animações
  DURACAO_ANIMACAO: 300,
  
  // Dimensões
  CARD_SPACING: 12,
  BORDER_RADIUS: 16,
  SHADOW_ELEVATION: 3
};

// Mensagens da aplicação
export const MENSAGENS = {
  CARREGANDO: {
    PROBLEMAS: "Carregando problemas...",
    CURIOSIDADES: "Carregando curiosidades...",
    PERFIL: "Carregando seu perfil...",
    GERAL: "Carregando..."
  },
  
  ERRO: {
    CARREGAR_PROBLEMAS: "Não foi possível carregar os problemas",
    CARREGAR_CURIOSIDADES: "Erro ao carregar curiosidades",
    CARREGAR_PERFIL: "Erro ao carregar estatísticas",
    SALVAR_RESPOSTA: "Não foi possível salvar sua resposta",
    GENERICO: "Ops! Algo deu errado"
  },
  
  SUCESSO: {
    RESPOSTA_CORRETA: "Parabéns! Resposta correta!",
    PROBLEMA_RESOLVIDO: "Problema resolvido com sucesso!"
  },
  
  TEMPO_ESGOTADO: {
    TITULO: "Tempo Esgotado!",
    MENSAGEM: "O tempo para resolver este problema acabou."
  },
  
  FOOTER: {
    PRINCIPAL: "ContaAí 30 - Matemática da nossa terra",
    LOCALIZACAO: "Curionópolis - Pará",
    MOTIVACIONAL: "Cada problema resolvido te aproxima mais do conhecimento"
  }
};

// Utilidades
export const formatarTempo = (segundos) => {
  const mins = Math.floor(segundos / 60);
  const secs = segundos % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const obterCorTimer = (tempoRestante) => {
  if (tempoRestante < 60) return CORES.error;
  if (tempoRestante < 120) return CORES.warning;
  return CORES.success;
};

export const calcularNivel = (pontuacao) => {
  return Math.floor(pontuacao / CONFIGURACOES.PONTOS_POR_NIVEL) + 1;
};

export const obterTituloNivel = (nivel) => {
  return CONFIGURACOES.TITULOS_NIVEL[Math.min(nivel, 5)] || "Mestre da Matemática";
};

export const gerarAlternativas = (respostaCorreta, tipo = 'numero') => {
  if (tipo === 'numero') {
    const alternativas = [
      respostaCorreta,
      respostaCorreta + Math.floor(Math.random() * 10) + 1,
      respostaCorreta - Math.floor(Math.random() * 5) - 1,
      respostaCorreta + Math.floor(Math.random() * 20) + 5
    ].filter(alt => alt > 0).slice(0, 4);
    
    return alternativas.sort(() => Math.random() - 0.5);
  }
  
  if (tipo === 'tempo') {
    // Para respostas de tempo como "7h40"
    return [respostaCorreta]; // Implementar lógica específica se necessário
  }
  
  return [respostaCorreta];
};