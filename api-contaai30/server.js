// ==============================================
// CONTAAI 30 - SERVIDOR PRINCIPAL CORRIGIDO
// ava02_app30/api-contaai30/src/server.js
// ==============================================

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

// Dados em memória (simulando banco de dados)
const curiosidades = [
    {
        titulo: "História de Curionópolis",
        conteudo: "Curionópolis foi fundada em 1988 como resultado da descoberta de jazidas de ouro na região, atraindo pessoas de todo o Brasil em busca de oportunidades."
    },
    {
        titulo: "Serra Pelada",
        conteudo: "A cidade fica próxima ao famoso garimpo de Serra Pelada, que foi um dos maiores garimpos a céu aberto do mundo nos anos 80."
    },
    {
        titulo: "População e Economia",
        conteudo: "Com cerca de 15.000 habitantes, Curionópolis tem sua economia baseada na agricultura, pecuária e comércio local."
    }
];

const problemas = [
    {
        id: 1,
        categoria: 'Comércio Local',
        enunciado: 'No Mercado Municipal de Curionópolis, dona Maria vende 3 quilos de açaí por R$ 45,00. Quanto custa 1 quilo de açaí?',
        contexto: 'O Mercado Municipal é um dos principais pontos comerciais da cidade.',
        resposta_correta: 15.00,
        dica: 'Divida o valor total pela quantidade de quilos.',
        explicacao: 'Para encontrar o preço por quilo: R$ 45,00 ÷ 3 kg = R$ 15,00',
        curiosidade: 'O açaí é um dos produtos mais vendidos no mercado de Curionópolis.',
        dificuldade: 1
    },
    {
        id: 2,
        categoria: 'Comércio Local',
        enunciado: 'Na padaria do seu João, um pão custa R$ 0,75. Se você comprar 8 pães, quanto pagará?',
        contexto: 'A padaria do seu João funciona desde 1995 no centro da cidade.',
        resposta_correta: 6.00,
        dica: 'Multiplique o preço de um pão pela quantidade.',
        explicacao: 'R$ 0,75 × 8 pães = R$ 6,00',
        curiosidade: 'Seu João é conhecido por acordar às 4h para preparar os pães frescos.',
        dificuldade: 1
    },
    {
        id: 3,
        categoria: 'Transporte',
        enunciado: 'A distância entre Curionópolis e Marabá é de 120 km. Se um ônibus faz essa viagem em 2 horas, qual a velocidade média?',
        contexto: 'A rodovia que liga Curionópolis a Marabá é uma das principais vias de acesso da região.',
        resposta_correta: 60.00,
        dica: 'Velocidade = distância ÷ tempo',
        explicacao: 'Velocidade média = 120 km ÷ 2 horas = 60 km/h',
        curiosidade: 'Marabá é a cidade mais próxima com aeroporto, importante para o desenvolvimento regional.',
        dificuldade: 2
    },
    {
        id: 4,
        categoria: 'Transporte',
        enunciado: 'Um mototáxi cobra R$ 2,50 por quilômetro rodado. Quanto custará uma corrida de 6 km?',
        contexto: 'Os mototáxis são um meio de transporte muito comum em Curionópolis.',
        resposta_correta: 15.00,
        dica: 'Multiplique o preço por km pela distância.',
        explicacao: 'R$ 2,50 × 6 km = R$ 15,00',
        curiosidade: 'Os mototáxis ajudam a conectar bairros mais afastados do centro da cidade.',
        dificuldade: 1
    },
    {
        id: 5,
        categoria: 'Agricultura',
        enunciado: 'Um agricultor de Curionópolis colheu 480 kg de mandioca. Se cada saco comporta 30 kg, quantos sacos ele precisará?',
        contexto: 'A mandioca é um dos principais cultivos da região.',
        resposta_correta: 16.00,
        dica: 'Divida a quantidade total pela capacidade de cada saco.',
        explicacao: '480 kg ÷ 30 kg por saco = 16 sacos',
        curiosidade: 'A mandioca pode ser processada para fazer farinha, um produto muito valorizado na região.',
        dificuldade: 2
    },
    {
        id: 6,
        categoria: 'Agricultura',
        enunciado: 'Uma plantação de milho rende 150 sacas por hectare. Se o agricultor tem 4 hectares, quantas sacas ele colherá?',
        contexto: 'O milho é cultivado principalmente para alimentação animal nas fazendas da região.',
        resposta_correta: 600.00,
        dica: 'Multiplique o rendimento por hectare pela área total.',
        explicacao: '150 sacas/hectare × 4 hectares = 600 sacas',
        curiosidade: 'O milho é essencial para a criação de gado na região.',
        dificuldade: 2
    },
    {
        id: 7,
        categoria: 'Economia Doméstica',
        enunciado: 'Uma família gasta R$ 800,00 por mês com alimentação. Quanto gastará em um ano?',
        contexto: 'O planejamento familiar é importante para as famílias de Curionópolis organizarem seu orçamento.',
        resposta_correta: 9600.00,
        dica: 'Multiplique o gasto mensal por 12 meses.',
        explicacao: 'R$ 800,00 × 12 meses = R$ 9.600,00',
        curiosidade: 'Muitas famílias da cidade produzem parte dos alimentos em hortas caseiras.',
        dificuldade: 2
    },
    {
        id: 8,
        categoria: 'Economia Doméstica',
        enunciado: 'Se a conta de energia elétrica veio R$ 180,00 e deve ser dividida igualmente entre 4 pessoas, quanto cada uma pagará?',
        contexto: 'É comum famílias dividirem as contas de casa entre os membros que trabalham.',
        resposta_correta: 45.00,
        dica: 'Divida o valor total pelo número de pessoas.',
        explicacao: 'R$ 180,00 ÷ 4 pessoas = R$ 45,00 por pessoa',
        curiosidade: 'A energia elétrica chegou a Curionópolis na década de 1990.',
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
let temposRespostas = []; // Array para armazenar tempos de resposta

// ROTAS DA API

// Health Check
app.get('/api/health', (req, res) => {
    console.log('🏥 Health check acessado');
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        message: 'ContaAí 30 API está funcionando!',
        servidor: 'Rodando na porta ' + PORT,
        ip: '10.0.0.25'
    });
});

// Buscar todas as categorias
app.get('/api/categorias', (req, res) => {
    try {
        console.log('📂 Buscando categorias...');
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
        console.log(`✅ ${categorias.length} categorias encontradas`);
        res.json(categorias);
    } catch (error) {
        console.error('❌ Erro ao buscar categorias:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar problema aleatório por categoria
app.get('/api/problemas/aleatorio/:categoria', (req, res) => {
    try {
        const categoria = decodeURIComponent(req.params.categoria);
        console.log(`🎲 Buscando problema aleatório para categoria: ${categoria}`);
        const problemasDaCategoria = problemas.filter(p => p.categoria === categoria);
        
        if (problemasDaCategoria.length === 0) {
            console.log(`❌ Nenhum problema encontrado para categoria: ${categoria}`);
            return res.status(404).json({ error: 'Nenhum problema encontrado para esta categoria' });
        }
        
        const problemaAleatorio = problemasDaCategoria[Math.floor(Math.random() * problemasDaCategoria.length)];
        console.log(`✅ Problema ${problemaAleatorio.id} selecionado para ${categoria}`);
        res.json(problemaAleatorio);
    } catch (error) {
        console.error('❌ Erro ao buscar problema:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Salvar resposta do usuário
app.post('/api/respostas', (req, res) => {
    try {
        const { problema_id, resposta_usuario, correto, pontuacao, tempo_resposta, usou_dica } = req.body;
        console.log(`💾 Salvando resposta para problema ${problema_id}...`);
        console.log(`📝 Dados recebidos:`, { problema_id, resposta_usuario, correto, pontuacao, tempo_resposta, usou_dica });
        
        // Calcular pontuação baseada na dificuldade do problema
        const problema = problemas.find(p => p.id === problema_id);
        let pontuacaoCalculada = 0;
        
        if (correto) {
            if (pontuacao && pontuacao > 0) {
                pontuacaoCalculada = pontuacao;
            } else if (problema) {
                // Pontuação baseada na dificuldade: fácil=10, médio=15, difícil=20
                pontuacaoCalculada = problema.dificuldade === 1 ? 10 : problema.dificuldade === 2 ? 15 : 20;
            } else {
                pontuacaoCalculada = 10; // padrão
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
        
        console.log(`✅ Pontuação calculada: ${pontuacaoCalculada} para problema dificuldade ${problema?.dificuldade || 'N/A'}`);
        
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
        
        console.log(`✅ Resposta ${novaResposta.id} salva com sucesso`);
        res.status(201).json({
            message: 'Resposta salva com sucesso!',
            id: novaResposta.id
        });
    } catch (error) {
        console.error('❌ Erro ao salvar resposta:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar estatísticas do usuário - ROTA CORRIGIDA
app.get('/api/estatisticas', (req, res) => {
    try {
        console.log('📊 Calculando estatísticas completas...');
        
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
            : 'Matemática';
        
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
            disponveis: totalProblemas,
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
        
        console.log('✅ Estatísticas calculadas:', {
            pontuacaoTotal: estatisticas.pontuacaoTotal,
            problemasCorretos: estatisticas.problemasCorretos,
            problemasResolvidos: estatisticas.problemasResolvidos,
            sequenciaAtual: estatisticas.sequenciaAtual,
            categoriaFavorita: estatisticas.categoriaFavorita
        });
        
        res.json(estatisticas);
    } catch (error) {
        console.error('❌ Erro ao buscar estatísticas:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar histórico de respostas
app.get('/api/historico', (req, res) => {
    try {
        console.log('📜 Buscando histórico de respostas...');
        const historicoRecente = respostas
            .slice(-10)
            .reverse()
            .map(resposta => ({
                ...resposta,
                problema_id: resposta.problema_id,
                correto: resposta.correto,
                pontuacao: resposta.pontuacao,
                created_at: resposta.created_at
            }));
        
        console.log(`✅ ${historicoRecente.length} registros no histórico`);
        res.json(historicoRecente);
    } catch (error) {
        console.error('❌ Erro ao buscar histórico:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Buscar curiosidades
app.get('/api/curiosidades', (req, res) => {
    try {
        console.log('🎯 Buscando curiosidades...');
        console.log(`✅ ${curiosidades.length} curiosidades encontradas`);
        res.json(curiosidades);
    } catch (error) {
        console.error('❌ Erro ao buscar curiosidades:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Nova rota para resetar estatísticas (para testes)
app.post('/api/reset-estatisticas', (req, res) => {
    try {
        console.log('🔄 Resetando estatísticas...');
        respostas = [];
        contador_respostas = 1;
        sequenciaAtual = 0;
        melhorSequencia = 0;
        dicasUsadas = 0;
        temposRespostas = [];
        
        console.log('✅ Estatísticas resetadas com sucesso');
        res.json({ message: 'Estatísticas resetadas com sucesso!' });
    } catch (error) {
        console.error('❌ Erro ao resetar estatísticas:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Nova rota para adicionar dados de teste
app.post('/api/dados-teste', (req, res) => {
    try {
        console.log('🧪 Adicionando dados de teste...');
        
        // Adicionar algumas respostas de exemplo
        const respostasExemplo = [
            { problema_id: 1, resposta_usuario: 15, correto: true, pontuacao: 10, tempo_resposta: 25, usou_dica: false },
            { problema_id: 2, resposta_usuario: 6, correto: true, pontuacao: 10, tempo_resposta: 30, usou_dica: false },
            { problema_id: 3, resposta_usuario: 60, correto: true, pontuacao: 15, tempo_resposta: 45, usou_dica: true },
            { problema_id: 4, resposta_usuario: 15, correto: true, pontuacao: 10, tempo_resposta: 20, usou_dica: false },
            { problema_id: 5, resposta_usuario: 14, correto: false, pontuacao: 0, tempo_resposta: 60, usou_dica: true }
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
        sequenciaAtual = 2;
        
        console.log('✅ Dados de teste adicionados com sucesso');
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
        console.error('❌ Erro ao adicionar dados de teste:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Função auxiliar para descrições das categorias
function getDescricaoCategoria(nome) {
    const descricoes = {
        'Comércio Local': 'Problemas sobre compras, vendas e negócios em Curionópolis',
        'Transporte': 'Cálculos de distâncias, combustível e rotas na cidade',
        'Agricultura': 'Matemática aplicada à produção rural e agronegócio',
        'Economia Doméstica': 'Gestão financeira familiar e doméstica'
    };
    return descricoes[nome] || 'Problemas matemáticos contextualizados';
}

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    console.error('💥 Erro não tratado:', err);
    res.status(500).json({
        error: 'Erro interno do servidor',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado!'
    });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
    console.log(`❌ Rota não encontrada: ${req.method} ${req.originalUrl}`);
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
    console.log('🚀 Servidor ContaAí 30 iniciado!');
    console.log(`🌐 API rodando em: http://localhost:${PORT}`);
    console.log(`🌐 Acessível em rede: http://10.0.0.25:${PORT}`);
    console.log(`🏥 Health check: http://10.0.0.25:${PORT}/api/health`);
    console.log('');
    console.log('📋 Rotas disponíveis:');
    console.log('- GET /api/health');
    console.log('- GET /api/categorias');
    console.log('- GET /api/problemas/aleatorio/:categoria');
    console.log('- POST /api/respostas');
    console.log('- GET /api/estatisticas (CORRIGIDA)');
    console.log('- GET /api/historico');
    console.log('- GET /api/curiosidades');
    console.log('- POST /api/reset-estatisticas (NOVA)');
    console.log('- POST /api/dados-teste (NOVA)');
    console.log('');
    console.log('✅ Pronto para receber conexões do aplicativo!');
    console.log('💡 Dica: Use POST /api/dados-teste para adicionar dados de exemplo');
});

// Tratamento de sinais do sistema
process.on('SIGTERM', () => {
    console.log('🛑 Recebido SIGTERM, fechando servidor...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🛑 Recebido SIGINT, fechando servidor...');
    process.exit(0);
});