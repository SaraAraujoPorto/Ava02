// ==============================================
// CONTAAI 30 - MIGRAÇÃO DE CRIAÇÃO DAS TABELAS
// ava02/api-contaai30/src/database/migrations/001_create_tables.js
// ==============================================

exports.up = function(knex) {
  return knex.schema
    .createTable('curiosidades', (table) => {
      table.increments('id').primary();
      table.string('categoria').notNullable();
      table.string('titulo').notNullable();
      table.text('conteudo').notNullable();
      table.timestamps(true, true);
    })
    .createTable('problemas', (table) => {
      table.increments('id').primary();
      table.string('categoria').notNullable();
      table.string('titulo').notNullable();
      table.text('enunciado').notNullable();
      table.json('alternativas').notNullable();
      table.integer('correta').notNullable();
      table.text('explicacao').notNullable();
      table.text('dica').notNullable();
      table.integer('dificuldade').defaultTo(1);
      table.timestamps(true, true);
    })
    .createTable('resultados', (table) => {
      table.increments('id').primary();
      table.integer('problema_id').references('id').inTable('problemas');
      table.integer('resposta_dada');
      table.boolean('acertou').notNullable();
      table.integer('pontos').notNullable();
      table.integer('tempo_gasto').notNullable();
      table.boolean('usou_dica').defaultTo(false);
      table.timestamps(true, true);
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('resultados')
    .dropTableIfExists('problemas')
    .dropTableIfExists('curiosidades');
};