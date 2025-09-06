// src/controllers/estatisticasController.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar ao banco de dados
const dbPath = path.join(__dirname, '../../database.sqlite');
const db = new sqlite3.Database(dbPath);

const estatisticasController = {
  // Buscar estatísticas gerais
  async buscarEstatisticas(req, res) {
    try {
      console.log('Buscando estatísticas...');

      // Buscar estatísticas da tabela
      db.get('SELECT * FROM estatisticas WHERE id = 1', [], (err, row) => {
        if (err) {
          console.error('Erro ao buscar estatísticas:', err);
          return res.status(500).json({ error: 'Erro ao buscar estatísticas' });
        }

        if (!row) {
          // Se não existem estatísticas, criar dados iniciais
          console.log('Nenhuma estatística encontrada, criando dados iniciais...');
          
          const insertEstat = `
            INSERT INTO estatisticas (
              id,
              pontuacaoTotal, 
              problemasCorretos, 
              problemasResolvidos, 
              totalProblemas,
              sequenciaAtual,
              melhorSequencia,
              tempoMedio,
              dicasUsadas,
              categoriaFavorita
            ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `;

          db.run(insertEstat, [
            0,   // pontuacaoTotal
            0,   // problemasCorretos
            0,   // problemasResolvidos
            50,  // totalProblemas
            0,   // sequenciaAtual
            0,   // melhorSequencia
            0,   // tempoMedio
            0,   // dicasUsadas
            'Matemática' // categoriaFavorita
          ], function(insertErr) {
            if (insertErr) {
              console.error('Erro ao criar estatísticas iniciais:', insertErr);
              return res.status(500).json({ error: 'Erro ao criar estatísticas' });
            }

            const dadosIniciais = {
              pontuacaoTotal: 0,
              problemasCorretos: 0,
              problemasResolvidos: 0,
              totalProblemas: 50,
              sequenciaAtual: 0,
              melhorSequencia: 0,
              tempoMedio: 0,
              dicasUsadas: 0,
              categoriaFavorita: 'Matemática'
            };

            console.log('Estatísticas iniciais criadas:', dadosIniciais);
            res.json(dadosIniciais);
          });
        } else {
          console.log('Estatísticas encontradas:', row);
          res.json({
            pontuacaoTotal: row.pontuacaoTotal || 0,
            problemasCorretos: row.problemasCorretos || 0,
            problemasResolvidos: row.problemasResolvidos || 0,
            totalProblemas: row.totalProblemas || 50,
            sequenciaAtual: row.sequenciaAtual || 0,
            melhorSequencia: row.melhorSequencia || 0,
            tempoMedio: row.tempoMedio || 0,
            dicasUsadas: row.dicasUsadas || 0,
            categoriaFavorita: row.categoriaFavorita || 'Matemática'
          });
        }
      });

    } catch (error) {
      console.error('Erro no controller de estatísticas:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Resetar estatísticas (para desenvolvimento/teste)
  async resetarEstatisticas(req, res) {
    try {
      const resetQuery = `
        UPDATE estatisticas SET
          pontuacaoTotal = 0,
          problemasCorretos = 0,
          problemasResolvidos = 0,
          sequenciaAtual = 0,
          melhorSequencia = 0,
          tempoMedio = 0,
          dicasUsadas = 0
        WHERE id = 1
      `;

      db.run(resetQuery, [], (err) => {
        if (err) {
          console.error('Erro ao resetar estatísticas:', err);
          return res.status(500).json({ error: 'Erro ao resetar estatísticas' });
        }

        console.log('Estatísticas resetadas com sucesso');
        res.json({ 
          success: true,
          message: 'Estatísticas resetadas com sucesso'
        });
      });

    } catch (error) {
      console.error('Erro ao resetar estatísticas:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar estatísticas detalhadas por categoria
  async buscarEstatisticasPorCategoria(req, res) {
    try {
      const query = `
        SELECT 
          categoria,
          COUNT(*) as total_respostas,
          SUM(CASE WHEN correta = 1 THEN 1 ELSE 0 END) as total_acertos,
          AVG(tempo_gasto) as tempo_medio,
          SUM(CASE WHEN dica_usada = 1 THEN 1 ELSE 0 END) as dicas_usadas
        FROM respostas 
        GROUP BY categoria
        ORDER BY total_respostas DESC
      `;

      db.all(query, [], (err, rows) => {
        if (err) {
          console.error('Erro ao buscar estatísticas por categoria:', err);
          return res.status(500).json({ error: 'Erro ao buscar estatísticas por categoria' });
        }

        const estatisticas = rows.map(row => ({
          categoria: row.categoria,
          totalRespostas: row.total_respostas,
          totalAcertos: row.total_acertos,
          percentualAcerto: row.total_respostas > 0 ? 
            Math.round((row.total_acertos / row.total_respostas) * 100) : 0,
          tempoMedio: Math.round(row.tempo_medio || 0),
          dicasUsadas: row.dicas_usadas
        }));

        console.log('Estatísticas por categoria:', estatisticas);
        res.json(estatisticas);
      });

    } catch (error) {
      console.error('Erro ao buscar estatísticas por categoria:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

module.exports = estatisticasController;