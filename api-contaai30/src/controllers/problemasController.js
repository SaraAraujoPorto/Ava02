// ==============================================
// CONTAAI 30 - CONTROLLER DE PROBLEMAS PRINCIPAL
// ava02/api-contaai30/src/controllers/problemasController.js
// ==============================================

const knex = require('knex')(require('../database/config'));

const problemasController = {
  // Buscar todas as curiosidades
  async getCuriosidades(req, res) {
    try {
      const curiosidades = await knex('curiosidades')
        .select('*')
        .orderBy('id');
      
      res.json(curiosidades);
    } catch (error) {
      console.error('Erro ao buscar curiosidades:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar todos os problemas
  async getProblemas(req, res) {
    try {
      const problemas = await knex('problemas')
        .select('*')
        .orderBy('categoria', 'id');
      
      // Converter JSON string para array nas alternativas
      const problemasFormatados = problemas.map(problema => ({
        ...problema,
        alternativas: JSON.parse(problema.alternativas)
      }));

      res.json(problemasFormatados);
    } catch (error) {
      console.error('Erro ao buscar problemas:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar problema aleatório
  async getProblemaAleatorio(req, res) {
    try {
      const [problema] = await knex('problemas')
        .select('*')
        .orderByRaw('RANDOM()')
        .limit(1);
      
      if (!problema) {
        return res.status(404).json({ error: 'Nenhum problema encontrado' });
      }

      // Converter JSON string para array
      problema.alternativas = JSON.parse(problema.alternativas);
      
      res.json(problema);
    } catch (error) {
      console.error('Erro ao buscar problema aleatório:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar problemas por categoria
  async getProblemasPorCategoria(req, res) {
    try {
      const { categoria } = req.params;
      
      const problemas = await knex('problemas')
        .select('*')
        .where('categoria', categoria)
        .orderBy('id');
      
      // Converter JSON string para array nas alternativas
      const problemasFormatados = problemas.map(problema => ({
        ...problema,
        alternativas: JSON.parse(problema.alternativas)
      }));

      res.json(problemasFormatados);
    } catch (error) {
      console.error('Erro ao buscar problemas por categoria:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar problema específico
  async getProblema(req, res) {
    try {
      const { id } = req.params;
      
      const [problema] = await knex('problemas')
        .select('*')
        .where('id', id);
      
      if (!problema) {
        return res.status(404).json({ error: 'Problema não encontrado' });
      }

      // Converter JSON string para array
      problema.alternativas = JSON.parse(problema.alternativas);
      
      res.json(problema);
    } catch (error) {
      console.error('Erro ao buscar problema:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Salvar resultado do quiz
  async salvarResultado(req, res) {
    try {
      const {
        problema_id,
        resposta_dada,
        acertou,
        pontos,
        tempo_gasto,
        usou_dica
      } = req.body;

      const [id] = await knex('resultados').insert({
        problema_id,
        resposta_dada,
        acertou,
        pontos,
        tempo_gasto,
        usou_dica
      });

      res.status(201).json({ 
        message: 'Resultado salvo com sucesso',
        id 
      });
    } catch (error) {
      console.error('Erro ao salvar resultado:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar estatísticas do usuário
  async getEstatisticas(req, res) {
    try {
      // Total de problemas por categoria
      const totalProblemas = await knex('problemas')
        .count('* as count')
        .groupBy('categoria')
        .select('categoria');

      // Problemas resolvidos por categoria
      const problemasResolvidos = await knex('resultados')
        .join('problemas', 'resultados.problema_id', 'problemas.id')
        .count('* as count')
        .where('acertou', true)
        .groupBy('problemas.categoria')
        .select('problemas.categoria');

      // Estatísticas gerais
      const [stats] = await knex('resultados')
        .count('* as total_tentativas')
        .sum('pontos as pontuacao_total')
        .avg('tempo_gasto as tempo_medio');

      const [acertos] = await knex('resultados')
        .count('* as total_acertos')
        .where('acertou', true);

      // Melhor sequência (simplificado - seria necessário lógica mais complexa)
      const melhorSequencia = 5; // Valor mockado

      const estatisticas = {
        totalProblemas: totalProblemas.reduce((acc, cat) => acc + cat.count, 0),
        problemasResolvidos: acertos.total_acertos,
        pontuacaoTotal: stats.pontuacao_total || 0,
        melhorSequencia,
        tempoMedio: Math.round(stats.tempo_medio || 0),
        categorias: {}
      };

      // Organizar dados por categoria
      totalProblemas.forEach(cat => {
        estatisticas.categorias[cat.categoria] = {
          total: cat.count,
          resolvidos: 0
        };
      });

      problemasResolvidos.forEach(cat => {
        if (estatisticas.categorias[cat.categoria]) {
          estatisticas.categorias[cat.categoria].resolvidos = cat.count;
        }
      });

      res.json(estatisticas);
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

module.exports = problemasController;