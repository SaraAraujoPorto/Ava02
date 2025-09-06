// src/controllers/respostasController.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar ao banco de dados
const dbPath = path.join(__dirname, '../../database.sqlite');
const db = new sqlite3.Database(dbPath);

const respostasController = {
  // Salvar resposta do usuário
  async salvarResposta(req, res) {
    try {
      const {
        problema_id,
        resposta,
        correta,
        tempo_gasto,
        dica_usada,
        categoria,
        timestamp
      } = req.body;

      console.log('Dados recebidos para salvar resposta:', req.body);

      // Inserir resposta na tabela de respostas
      const insertResposta = `
        INSERT INTO respostas (
          problema_id, 
          resposta, 
          correta, 
          tempo_gasto, 
          dica_usada, 
          categoria, 
          timestamp
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      db.run(insertResposta, [
        problema_id,
        resposta,
        correta ? 1 : 0,
        tempo_gasto,
        dica_usada ? 1 : 0,
        categoria,
        timestamp || new Date().toISOString()
      ], function(err) {
        if (err) {
          console.error('Erro ao inserir resposta:', err);
          return res.status(500).json({ error: 'Erro ao salvar resposta' });
        }

        console.log('Resposta salva com ID:', this.lastID);

        // Atualizar estatísticas
        atualizarEstatisticas(correta, tempo_gasto, dica_usada, (estatErr) => {
          if (estatErr) {
            console.error('Erro ao atualizar estatísticas:', estatErr);
          }
        });

        res.json({
          success: true,
          id: this.lastID,
          message: 'Resposta salva com sucesso'
        });
      });

    } catch (error) {
      console.error('Erro no controller de respostas:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  // Buscar todas as respostas
  async buscarRespostas(req, res) {
    try {
      const query = `
        SELECT * FROM respostas 
        ORDER BY timestamp DESC 
        LIMIT 100
      `;

      db.all(query, [], (err, rows) => {
        if (err) {
          console.error('Erro ao buscar respostas:', err);
          return res.status(500).json({ error: 'Erro ao buscar respostas' });
        }

        res.json(rows);
      });

    } catch (error) {
      console.error('Erro ao buscar respostas:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

// Função para atualizar estatísticas
function atualizarEstatisticas(correta, tempoGasto, dicaUsada, callback) {
  // Primeiro, verificar se já existem estatísticas
  db.get('SELECT * FROM estatisticas WHERE id = 1', [], (err, row) => {
    if (err) {
      return callback(err);
    }

    if (!row) {
      // Criar estatísticas iniciais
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
          dicasUsadas
        ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const pontos = correta ? 20 : 0;
      const acertos = correta ? 1 : 0;

      db.run(insertEstat, [
        pontos,           // pontuacaoTotal
        acertos,          // problemasCorretos
        1,               // problemasResolvidos
        50,              // totalProblemas (estimativa)
        correta ? 1 : 0, // sequenciaAtual
        correta ? 1 : 0, // melhorSequencia
        tempoGasto || 0, // tempoMedio
        dicaUsada ? 1 : 0 // dicasUsadas
      ], callback);
    } else {
      // Atualizar estatísticas existentes
      const pontos = correta ? 20 : 0;
      const novaSequencia = correta ? (row.sequenciaAtual + 1) : 0;
      const melhorSequencia = Math.max(row.melhorSequencia, novaSequencia);
      
      // Calcular novo tempo médio
      const totalTempo = (row.tempoMedio * row.problemasResolvidos) + (tempoGasto || 0);
      const novoTempoMedio = Math.round(totalTempo / (row.problemasResolvidos + 1));

      const updateEstat = `
        UPDATE estatisticas SET
          pontuacaoTotal = pontuacaoTotal + ?,
          problemasCorretos = problemasCorretos + ?,
          problemasResolvidos = problemasResolvidos + 1,
          sequenciaAtual = ?,
          melhorSequencia = ?,
          tempoMedio = ?,
          dicasUsadas = dicasUsadas + ?
        WHERE id = 1
      `;

      db.run(updateEstat, [
        pontos,                    // adicionar pontos
        correta ? 1 : 0,          // adicionar acerto se correto
        novaSequencia,            // nova sequência
        melhorSequencia,          // melhor sequência
        novoTempoMedio,           // novo tempo médio
        dicaUsada ? 1 : 0         // adicionar dica se usada
      ], callback);
    }
  });
}

module.exports = respostasController;