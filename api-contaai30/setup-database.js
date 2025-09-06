// setup-database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

console.log('Conectado ao banco SQLite...');

// Criar tabela de respostas
db.run(`
    CREATE TABLE IF NOT EXISTS respostas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        problema_id INTEGER,
        resposta TEXT NOT NULL,
        correta INTEGER NOT NULL DEFAULT 0,
        tempo_gasto INTEGER DEFAULT 0,
        dica_usada INTEGER DEFAULT 0,
        categoria TEXT,
        timestamp TEXT DEFAULT CURRENT_TIMESTAMP
    )
`, (err) => {
    if (err) {
        console.error('Erro ao criar tabela respostas:', err);
    } else {
        console.log('✓ Tabela respostas criada com sucesso');
    }
});

// Criar tabela de estatísticas
db.run(`
    CREATE TABLE IF NOT EXISTS estatisticas (
        id INTEGER PRIMARY KEY,
        pontuacaoTotal INTEGER DEFAULT 0,
        problemasCorretos INTEGER DEFAULT 0,
        problemasResolvidos INTEGER DEFAULT 0,
        totalProblemas INTEGER DEFAULT 50,
        sequenciaAtual INTEGER DEFAULT 0,
        melhorSequencia INTEGER DEFAULT 0,
        tempoMedio INTEGER DEFAULT 0,
        dicasUsadas INTEGER DEFAULT 0,
        categoriaFavorita TEXT DEFAULT 'Matemática'
    )
`, (err) => {
    if (err) {
        console.error('Erro ao criar tabela estatisticas:', err);
    } else {
        console.log('✓ Tabela estatisticas criada com sucesso');
    }
});

// Fechar conexão
db.close((err) => {
    if (err) {
        console.error('Erro ao fechar banco:', err);
    } else {
        console.log('Banco de dados configurado com sucesso!');
    }
});