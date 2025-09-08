// update-database.js
const knex = require('knex');
const path = require('path');

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'database', 'contaai30.db')
  },
  useNullAsDefault: true
});

async function updateDatabase() {
  try {
    // Verificar se colunas existem e adicionar se necessário
    const hasTempoGasto = await db.schema.hasColumn('respostas', 'tempo_gasto');
    if (!hasTempoGasto) {
      await db.schema.table('respostas', table => {
        table.integer('tempo_gasto').defaultTo(0);
      });
      console.log('✓ Coluna tempo_gasto adicionada');
    }

    const hasDicaUsada = await db.schema.hasColumn('respostas', 'dica_usada');
    if (!hasDicaUsada) {
      await db.schema.table('respostas', table => {
        table.integer('dica_usada').defaultTo(0);
      });
      console.log('✓ Coluna dica_usada adicionada');
    }

    const hasCategoria = await db.schema.hasColumn('respostas', 'categoria');
    if (!hasCategoria) {
      await db.schema.table('respostas', table => {
        table.string('categoria').defaultTo('');
      });
      console.log('✓ Coluna categoria adicionada');
    }

    console.log('Database atualizado com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('Erro ao atualizar database:', error);
    process.exit(1);
  }
}

updateDatabase();