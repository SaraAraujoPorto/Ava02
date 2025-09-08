const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// ===================================
// CURIOSIDADES REAIS DE CURIONÓPOLIS
// ===================================
const curiosidades = [
    {
        titulo: "Major Curió e o Nome da Cidade",
        conteudo: "Curionópolis foi nomeada em homenagem ao Major Sebastião Rodrigues de Moura, conhecido como Major Curió, que comandou Serra Pelada durante o garimpo na década de 1980."
    },
    {
        titulo: "O Maior Garimpo a Céu Aberto do Mundo",
        conteudo: "Entre 1980 e 1983, Serra Pelada foi o maior garimpo a céu aberto do mundo, chegando a ter mais de 6 mil garimpeiros trabalhando simultaneamente."
    },
    {
        titulo: "Distância e Localização",
        conteudo: "Curionópolis está localizada a 753 km de Belém, capital do Pará, e possui uma área de 2.369 km². Hoje tem cerca de 17.846 habitantes."
    },
    {
        titulo: "Economia Atual da Cidade",
        conteudo: "Atualmente, a economia se baseia na mineração moderna, comércio local e agricultura. Em 2025, foram registradas 256 admissões de trabalhadores formais."
    },
    {
        titulo: "A Transformação de Serra Pelada",
        conteudo: "O que antes era um morro de 150m² hoje é uma cratera de 24 mil m² com 70-80 metros de profundidade, transformada em um lago pelas águas."
    },
    {
        titulo: "Centro de Apoio aos Garimpeiros",
        conteudo: "Curionópolis se consolidou como núcleo de apoio a Serra Pelada, sendo local de residência das famílias dos garimpeiros, já que mulheres eram proibidas no garimpo."
    },
    {
        titulo: "A Famosa Rua Tucupi",
        conteudo: "A Rua Tucupi é o coração comercial de Curionópolis! É lá que você encontra desde a farmácia até aquela loja de roupas que todo mundo conhece. Se você não passou pela Tucupi, não conhece a cidade de verdade!"
    },
    {
        titulo: "Mercado Municipal",
        conteudo: "No mercado municipal você encontra de tudo: frutas fresquinhas, verduras, peixe que chegou hoje do rio, carne boa e o melhor açaí da região!"
    },
    {
        titulo: "IDEB Campeão da Região",
        conteudo: "Curionópolis tem o maior IDEB da região do Carajás e o 3º melhor do Pará inteiro! Isso significa que nossos estudantes são os mais inteligentes da região. Motivo de muito orgulho!"
    },
    {
        titulo: "Complexo da Amazônia - Lazer Total",
        conteudo: "O Complexo da Amazônia é o point da garotada! Tem praça linda, playground para as crianças, quadra de esporte e espaço para eventos. E o melhor: os quiosques do Bonary Pizzaria e 30 Grill BBQ para matar a fome depois do futebol!"
    },
   
];

// ========================================
// PROBLEMAS MATEMÁTICOS CONTEXTUALIZADOS
// ========================================
const problemas = [
    {
        id: 1,
        categoria: 'História e Mineração',
        enunciado: 'Serra Pelada funcionou como o maior garimpo a céu aberto do mundo de 1980 a 1983. Se em 1982 havia 6.000 garimpeiros trabalhando, e cada um pagava 10% do seu faturamento ao "dono" da terra, quanto o proprietário recebia se cada garimpeiro faturava em média R$ 500,00 por mês? (valores atualizados)',
        contexto: 'O "Seu Genésio" foi considerado o primeiro "dono" de Serra Pelada, cobrando 10% de tudo que era extraído pelos garimpeiros.',
        resposta_correta: 300000.00,
        dica: 'Calcule 10% de R$ 500,00 para cada garimpeiro, depois multiplique pelo total de 6.000 garimpeiros.',
        explicacao: 'Cálculo: R$ 500,00 x 10% = R$ 50,00 por garimpeiro. R$ 50,00 x 6.000 garimpeiros = R$ 300.000,00 por mês.',
        curiosidade: 'Na realidade, os valores eram muito maiores! Alguns garimpeiros chegavam a encontrar pepitas de ouro de vários quilos.',
        dificuldade: 2
    },
    {
        id: 2,
        categoria: 'Geografia, Transporte e Demografia',
        enunciado: 'Um caminhoneiro sai de Curionópolis com destino a Belém, percorrendo 753 km. Se ele mantém uma velocidade média de 60 km/h e faz duas paradas de 30 minutos cada para descanso, quanto tempo total levará a viagem?',
        contexto: 'A rodovia que liga Curionópolis a Belém é fundamental para o escoamento da produção local e transporte de pessoas.',
        resposta_correta: 13.55,
        dica: 'Tempo de viagem = 753 km ÷ 60 km/h. Não esqueça de somar as paradas!',
        explicacao: 'Tempo dirigindo: 753 ÷ 60 = 12,55 horas. Paradas: 2 x 30 min = 60 min = 1 hora. Total: 12,55 + 1 = 13,55 horas.',
        curiosidade: 'Essa mesma rodovia foi percorrida por milhares de pessoas durante a "corrida do ouro" nos anos 80.',
        dificuldade: 2
    },
    {
        id: 3,
        categoria: 'Economia, Comércio e Serviços',
        enunciado: 'Em 2025, Curionópolis registrou 256 admissões e 183 desligamentos de trabalhadores formais, resultando em saldo positivo. Se o salário médio na região é de R$ 2.800,00, qual foi o impacto salarial mensal das novas contratações?',
        contexto: 'O mercado de trabalho formal em Curionópolis cresceu principalmente devido aos projetos de mineração moderna.',
        resposta_correta: 204400.00,
        dica: 'Primeiro calcule o saldo de trabalhadores (admissões - desligamentos), depois multiplique pelo salário médio.',
        explicacao: 'Saldo: 256 - 183 = 73 novos trabalhadores. Impacto salarial: 73 x R$ 2.800,00 = R$ 204.400,00 por mês.',
        curiosidade: 'Este crescimento é superior ao ano anterior, quando o saldo foi negativo (-22 trabalhadores).',
        dificuldade: 2
    },
    {
        id: 4,
        categoria: 'Geografia, Transporte e Demografia',
        enunciado: 'Curionópolis possui 17.846 habitantes distribuídos em 2.369 km² de área. Qual é a densidade demográfica da cidade (habitantes por km²)?',
        contexto: 'Com esta área extensa, Curionópolis é uma das cidades com menor densidade demográfica da região.',
        resposta_correta: 7.53,
        dica: 'Densidade demográfica = população total ÷ área territorial.',
        explicacao: 'Densidade = 17.846 habitantes ÷ 2.369 km² = 7,53 habitantes por km².',
        curiosidade: 'Para comparação, Belém tem mais de 1.300 habitantes por km², mostrando como Curionópolis é uma cidade espaçosa.',
        dificuldade: 1
    },
    // ... (manter as demais questões originais, até id: 22)
    
    // ========================================
    // NOVAS QUESTÕES SIMPLES E ENGRAÇADAS
    // ========================================
    
    // História e Mineração
    {
        id: 23,
        categoria: 'História e Mineração',
        enunciado: 'Seu Genésio encontrou 3 pepitas de ouro no garimpo, cada uma pesando 2 kg. Se ele resolveu dividir igualmente com seus 2 ajudantes, quantos kg cada um vai levar?',
        contexto: 'Até os pequenos ajudantes do garimpo queriam uma parte do tesouro!',
        resposta_correta: 2,
        dica: 'Some o peso total e divida pelo número de pessoas.',
        explicacao: 'Total: 3 x 2 kg = 6 kg. Dividido por 3 pessoas = 2 kg cada.',
        curiosidade: 'No garimpo, dividir era sempre motivo de risadas e discussão ao mesmo tempo!',
        dificuldade: 1
    },
    {
        id: 24,
        categoria: 'História e Mineração',
        enunciado: 'Um garimpeiro tentou carregar 10 baldes de terra por dia, mas derrubou 2 no caminho. Quantos baldes chegaram ao destino?',
        contexto: 'O garimpeiro tinha pressa e acabou fazendo bagunça!',
        resposta_correta: 8,
        dica: 'Subtraia os baldes perdidos do total.',
        explicacao: '10 - 2 = 8 baldes chegaram.',
        curiosidade: 'No garimpo, perder baldes era comum, mas ninguém desanimava!',
        dificuldade: 1
    },
    
    // Economia, Comércio e Serviços
    {
        id: 25,
        categoria: 'Economia, Comércio e Serviços',
        enunciado: 'Dona Maria vendeu 5 cocos por R$ 2,00 cada e deu 1 de graça para o amigo. Quanto ela ganhou com os cocos?',
        contexto: 'Dona Maria sempre gosta de fazer gracinha com os clientes!',
        resposta_correta: 8,
        dica: 'Conte quantos cocos ela recebeu pagamento e multiplique pelo preço.',
        explicacao: 'Pagos: 5 - 1 grátis = 4 cocos pagos. 4 x 2 = R$ 8,00.',
        curiosidade: 'Dar um de graça é uma ótima forma de fidelizar clientes!',
        dificuldade: 1
    },
    {
        id: 26,
        categoria: 'Economia, Comércio e Serviços',
        enunciado: 'Na feira, seu João vende 10 bananas e 10 laranjas. Um cliente compra tudo e pede desconto de R$ 5,00. Se o total era R$ 25,00, quanto ele pagou no final?',
        contexto: 'Na feira, sempre tem aquele cliente que negocia até com sorriso!',
        resposta_correta: 20,
        dica: 'Subtraia o desconto do total.',
        explicacao: '25 - 5 = R$ 20,00.',
        curiosidade: 'Negociar na feira é quase uma arte local!',
        dificuldade: 1
    },
    
    // Geografia, Transporte e Demografia
    {
        id: 27,
        categoria: 'Geografia, Transporte e Demografia',
        enunciado: 'Um ônibus vai de Curionópolis a Marabá com 10 passageiros. Em Belém, entram mais 5. Quantos passageiros estão agora no ônibus?',
        contexto: 'O motorista sempre avisa: “Segura firme que ainda vai encher mais!”',
        resposta_correta: 15,
        dica: 'Some os passageiros iniciais com os novos.',
        explicacao: '10 + 5 = 15 passageiros.',
        curiosidade: 'Ônibus lotado é cena comum em feriados!',
        dificuldade: 1
    },
    {
        id: 28,
        categoria: 'Geografia, Transporte e Demografia',
        enunciado: 'Curionópolis tem 4 bairros com 25 casas cada. Quantas casas existem no total?',
        contexto: 'Cada bairro é pequeno, mas cheio de histórias engraçadas!',
        resposta_correta: 100,
        dica: 'Multiplique o número de bairros pelo número de casas.',
        explicacao: '4 x 25 = 100 casas.',
        curiosidade: 'Mesmo bairros pequenos têm vizinhos que sabem de tudo!',
        dificuldade: 1
    },
    
    // Educação, Esportes e Administração Pública
    {
        id: 29,
        categoria: 'Educação, Esportes e Administração Pública',
        enunciado: 'Na escola Top do Pará, 12 alunos compraram 2 cadernos cada. Quantos cadernos foram comprados no total?',
        contexto: 'Os alunos estavam preparados para muitas anotações!',
        resposta_correta: 24,
        dica: 'Multiplique o número de alunos pelo número de cadernos.',
        explicacao: '12 x 2 = 24 cadernos.',
        curiosidade: 'Alguns alunos ainda conseguem perder metade dos cadernos no primeiro mês!',
        dificuldade: 1
    },
    {
        id: 30,
        categoria: 'Educação, Esportes e Administração Pública',
        enunciado: 'Durante o recreio, 8 crianças jogam bola. Cada criança toca a bola 3 vezes. Quantos toques foram dados no total?',
        contexto: 'O recreio é hora de gastar energia e rir bastante!',
        resposta_correta: 24,
        dica: 'Multiplique o número de crianças pelo número de toques.',
        explicacao: '8 x 3 = 24 toques.',
        curiosidade: 'Mesmo com 24 toques, a bola sempre acaba perdida no mato!',
        dificuldade: 1
    }
];

// Armazenar respostas dos usuários em memória
let respostas = [];
let contador_respostas = 1;

// Variáveis adicionais para estatísticas completas
let sequenciaAtual = 0;
let melhorSequencia = 0;
let dicasUsadas = 0;
let temposRespostas = [];

// ============================================
// ROTAS DA API
// ============================================

// Health Check
app.get('/api/health', (req, res) => {
    console.log('Health check acessado');
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        message: 'ContaAí 30 API está funcionando!',
        versao: '2.0 - Dados Reais de Curionópolis',
        total_problemas: problemas.length,
        total_curiosidades: curiosidades.length
    });
});

// Buscar todas as categorias
app.get('/api/categorias', (req, res) => {
    try {
        console.log('Buscando categorias...');
        const categoriaMap = {};

        problemas.forEach(problema => {
            if (!categoriaMap[problema.categoria]) {
                categoriaMap[problema.categoria] = {
                    id: problema.categoria.replace(/\s+/g, '_').toLowerCase(),
                    nome: problema.categoria,
                    total_problemas: 0,
                    descricao: getDescricaoCategoria(problema.categoria)
                };
            }
            categoriaMap[problema.categoria].total_problemas++;
        });

        const categorias = Object.values(categoriaMap);
        console.log(`${categorias.length} categorias encontradas`);
        res.json(categorias);
    } catch (error) {
        console.error('Erro ao buscar categorias:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar problema aleatório por categoria
app.get('/api/problemas/aleatorio/:categoria', (req, res) => {
    try {
        const categoria = decodeURIComponent(req.params.categoria);
        console.log(`Buscando problema aleatório para categoria: ${categoria}`);

        const problemasDaCategoria = problemas.filter(p => p.categoria === categoria);

        if (problemasDaCategoria.length === 0) {
            console.log(`Nenhum problema encontrado para categoria: ${categoria}`);
            return res.status(404).json({
                error: 'Nenhum problema encontrado para esta categoria'
            });
        }

        const problemaAleatorio = problemasDaCategoria[Math.floor(Math.random() * problemasDaCategoria.length)];
        console.log(`Problema ${problemaAleatorio.id} selecionado para ${categoria}`);
        res.json(problemaAleatorio);
    } catch (error) {
        console.error('Erro ao buscar problema:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Salvar resposta do usuário
app.post('/api/respostas', (req, res) => {
    try {
        const { problema_id, resposta_usuario, correto, pontuacao, tempo_resposta, usou_dica } = req.body;
        console.log(`Salvando resposta para problema ${problema_id}...`);
        console.log(`Dados recebidos:`, { problema_id, resposta_usuario, correto, pontuacao, tempo_resposta, usou_dica });

        // Calcular pontuação baseada na dificuldade do problema
        const problema = problemas.find(p => p.id === problema_id);
        let pontuacaoCalculada = 0;

        if (correto) {
            if (pontuacao && pontuacao > 0) {
                pontuacaoCalculada = pontuacao;
            } else if (problema) {
                // Pontuação baseada na dificuldade: fácil=10, médio=20, difícil=30
                pontuacaoCalculada = problema.dificuldade === 1 ? 10 : problema.dificuldade === 2 ? 20 : 30;
            } else {
                pontuacaoCalculada = 15; // padrão
            }
        }

        const novaResposta = {
            id: contador_respostas++,
            problema_id,
            resposta_usuario,
            correto,
            pontuacao: pontuacaoCalculada,
            tempo_resposta: tempo_resposta || 30,
            usou_dica: usou_dica || false,
            created_at: new Date().toISOString()
        };

        console.log(`Pontuação calculada: ${pontuacaoCalculada} para problema dificuldade ${problema?.dificuldade || 'N/A'}`);
        respostas.push(novaResposta);

        // Atualizar estatísticas
        if (correto) {
            sequenciaAtual++;
            if (sequenciaAtual > melhorSequencia) {
                melhorSequencia = sequenciaAtual;
            }
        } else {
            sequenciaAtual = 0;
        }

        if (usou_dica) {
            dicasUsadas++;
        }

        if (tempo_resposta) {
            temposRespostas.push(tempo_resposta);
        }

        console.log(`Resposta ${novaResposta.id} salva com sucesso`);
        res.status(201).json({
            message: 'Resposta salva com sucesso!',
            id: novaResposta.id
        });
    } catch (error) {
        console.error('Erro ao salvar resposta:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar estatísticas do usuário - ROTA CORRIGIDA
app.get('/api/estatisticas', (req, res) => {
    try {
        console.log('Calculando estatísticas completas...');

        const totalProblemas = problemas.length;
        const problemasResolvidos = respostas.length;
        const problemasCorretos = respostas.filter(r => r.correto).length;
        const pontuacaoTotal = respostas.reduce((total, r) => total + (r.pontuacao || 0), 0);

        // Calcular categoria favorita
        const categorias = {};
        respostas.forEach(resposta => {
            const problema = problemas.find(p => p.id === resposta.problema_id);
            if (problema) {
                categorias[problema.categoria] = (categorias[problema.categoria] || 0) + 1;
            }
        });

        const categoriaFavorita = Object.keys(categorias).length > 0
            ? Object.keys(categorias).reduce((a, b) => categorias[a] > categorias[b] ? a : b)
            : 'História Local';

        // Calcular tempo médio
        const tempoMedio = temposRespostas.length > 0
            ? Math.round(temposRespostas.reduce((a, b) => a + b, 0) / temposRespostas.length)
            : 0;

        const estatisticas = {
            // Campos básicos
            totalProblemas,
            problemasResolvidos,
            problemasCorretos,
            pontuacaoTotal,
            // Campos adicionais que o ProfileScreen espera
            categoriaFavorita,
            sequenciaAtual,
            melhorSequencia,
            tempoMedio,
            dicasUsadas,
            // Campos alternativos para compatibilidade
            pontos: pontuacaoTotal,
            acertos: problemasCorretos,
            resolvidos: problemasResolvidos,
            disponiveis: totalProblemas,
            categoria: categoriaFavorita,
            streak: sequenciaAtual,
            bestStreak: melhorSequencia,
            avgTime: tempoMedio,
            hints: dicasUsadas,
            score: pontuacaoTotal,
            correct: problemasCorretos,
            total: problemasResolvidos,
            available: totalProblemas
        };

        console.log('Estatísticas calculadas:', {
            pontuacaoTotal: estatisticas.pontuacaoTotal,
            problemasCorretos: estatisticas.problemasCorretos,
            problemasResolvidos: estatisticas.problemasResolvidos,
            sequenciaAtual: estatisticas.sequenciaAtual,
            categoriaFavorita: estatisticas.categoriaFavorita
        });

        res.json(estatisticas);
    } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar histórico de respostas
app.get('/api/historico', (req, res) => {
    try {
        console.log('Buscando histórico de respostas...');

        const historicoRecente = respostas
            .slice(-10)
            .reverse()
            .map(resposta => ({
                ...resposta,
                problema_titulo: problemas.find(p => p.id === resposta.problema_id)?.enunciado?.substring(0, 50) + '...' || 'Problema não encontrado',
                categoria: problemas.find(p => p.id === resposta.problema_id)?.categoria || 'Desconhecida'
            }));

        console.log(`${historicoRecente.length} registros no histórico`);
        res.json(historicoRecente);
    } catch (error) {
        console.error('Erro ao buscar histórico:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar curiosidades
app.get('/api/curiosidades', (req, res) => {
    try {
        console.log('Buscando curiosidades...');
        console.log(`${curiosidades.length} curiosidades encontradas`);
        res.json(curiosidades);
    } catch (error) {
        console.error('Erro ao buscar curiosidades:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Nova rota para resetar estatísticas (para testes)
app.post('/api/reset-estatisticas', (req, res) => {
    try {
        console.log('Resetando estatísticas...');

        respostas = [];
        contador_respostas = 1;
        sequenciaAtual = 0;
        melhorSequencia = 0;
        dicasUsadas = 0;
        temposRespostas = [];

        console.log('Estatísticas resetadas com sucesso');
        res.json({ message: 'Estatísticas resetadas com sucesso!' });
    } catch (error) {
        console.error('Erro ao resetar estatísticas:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Nova rota para adicionar dados de teste
app.post('/api/dados-teste', (req, res) => {
    try {
        console.log('Adicionando dados de teste...');

        // Adicionar algumas respostas de exemplo com base nos novos problemas
        const respostasExemplo = [
            { problema_id: 1, resposta_usuario: '300000', correto: true, pontuacao: 20, tempo_resposta: 35, usou_dica: false },
            { problema_id: 4, resposta_usuario: '7.53', correto: true, pontuacao: 10, tempo_resposta: 20, usou_dica: false },
            { problema_id: 5, resposta_usuario: '16.50', correto: true, pontuacao: 10, tempo_resposta: 25, usou_dica: false },
            { problema_id: 7, resposta_usuario: '40', correto: true, pontuacao: 10, tempo_resposta: 15, usou_dica: false },
            { problema_id: 2, resposta_usuario: '12', correto: false, pontuacao: 0, tempo_resposta: 60, usou_dica: true },
            { problema_id: 8, resposta_usuario: '1890', correto: true, pontuacao: 20, tempo_resposta: 30, usou_dica: false },
        ];

        respostasExemplo.forEach(resposta => {
            const novaResposta = {
                id: contador_respostas++,
                ...resposta,
                created_at: new Date().toISOString()
            };
            respostas.push(novaResposta);

            if (resposta.correto) {
                sequenciaAtual++;
                if (sequenciaAtual > melhorSequencia) {
                    melhorSequencia = sequenciaAtual;
                }
            } else {
                sequenciaAtual = 0;
            }

            if (resposta.usou_dica) {
                dicasUsadas++;
            }

            temposRespostas.push(resposta.tempo_resposta);
        });

        // Resetar sequência atual para valor mais realista
        sequenciaAtual = 3;
        console.log('Dados de teste adicionados com sucesso');
        res.json({
            message: 'Dados de teste adicionados com sucesso!',
            respostas_adicionadas: respostasExemplo.length,
            estatisticas: {
                problemasResolvidos: respostas.length,
                problemasCorretos: respostas.filter(r => r.correto).length,
                pontuacaoTotal: respostas.reduce((total, r) => total + (r.pontuacao || 0), 0),
                sequenciaAtual,
                melhorSequencia,
                dicasUsadas
            }
        });
    } catch (error) {
        console.error('Erro ao adicionar dados de teste:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Função auxiliar para descrições das categorias
function getDescricaoCategoria(nome) {
    const descricoes = {
    'História e Mineração': 'Problemas simples sobre garimpo e mineração histórica, com humor',
    'Economia, Comércio e Serviços': 'Situações engraçadas e fáceis do comércio e economia local',
    'Geografia, Transporte e Demografia': 'Cálculos básicos sobre transporte e população da cidade',
    'Educação, Esportes e Administração Pública': 'Problemas simples de escola, esporte e administração pública'
    };
    return descricoes[nome] || 'Problemas matemáticos contextualizados com Curionópolis';
}

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    console.error('Erro não tratado:', err);
    res.status(500).json({
        error: 'Erro interno do servidor',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado!'
    });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
    console.log(`Rota não encontrada: ${req.method} ${req.originalUrl}`);
    res.status(404).json({
        error: 'Rota não encontrada',
        path: req.originalUrl,
        metodo: req.method,
        rotas_disponiveis: [
            'GET /api/health',
            'GET /api/categorias',
            'GET /api/problemas/aleatorio/:categoria',
            'POST /api/respostas',
            'GET /api/estatisticas',
            'GET /api/historico',
            'GET /api/curiosidades',
            'POST /api/reset-estatisticas',
            'POST /api/dados-teste'
        ]
    });
});

// Inicializar servidor
app.listen(PORT, '0.0.0.0', () => {
    const networkInterfaces = require('os').networkInterfaces();
    let localIp = 'localhost';
    try {
        // Tenta encontrar um endereço IPv4 que não seja interno
        const nets = networkInterfaces;
        for (const name of Object.keys(nets)) {
            for (const net of nets[name]) {
                if (net.family === 'IPv4' && !net.internal) {
                    localIp = net.address;
                    break;
                }
            }
            if(localIp !== 'localhost') break;
        }
    } catch (e) {
        console.log("Não foi possível obter o IP da rede local, usando localhost.")
    }

    console.log(`
  =============================================
  CONTAÍ 30 API v2.0 - DADOS REAIS!
  
  Servidor rodando em: http://localhost:${PORT}
  Acessível em rede: http://${localIp}:${PORT}
  Health check: http://${localIp}:${PORT}/api/health
  
  CONTEÚDO ATUALIZADO:
  • ${problemas.length} problemas baseados em dados reais
  • ${curiosidades.length} curiosidades históricas
  • ${Object.keys(problemas.reduce((acc, p) => { acc[p.categoria] = true; return acc; }, {})).length} categorias contextualizadas
  
  ROTAS DISPONÍVEIS:
  • GET /api/health - Status da API
  • GET /api/categorias - Categorias de problemas
  • GET /api/problemas/aleatorio/:categoria - Problema aleatório
  • POST /api/respostas - Salvar resposta do usuário
  • GET /api/estatisticas - Estatísticas do usuário
  • GET /api/historico - Histórico de respostas
  • GET /api/curiosidades - Curiosidades de Curionópolis
  • POST /api/reset-estatisticas - Reset para testes
  • POST /api/dados-teste - Adicionar dados de exemplo
  
  DICA: Use POST /api/dados-teste para testar!
  =============================================
  `);
});

// Tratamento de sinais do sistema
process.on('SIGTERM', () => {
    console.log('Recebido SIGTERM, fechando servidor...');
    process.exit(0);
});
process.on('SIGINT', () => {
    console.log('Recebido SIGINT, fechando servidor...');
    process.exit(0);
});