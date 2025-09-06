// ==============================================
// CONTAAI 30 - CONFIGURAÇÃO DO BANCO SQLITE
// ava02/api-contaai30/src/database/config.js
// ==============================================

const path = require('path');

const config = {
  client: 'sqlite3',
  connection: {
    filename: path.resolve(__dirname, '../../database.sqlite')
  },
  migrations: {
    directory: path.resolve(__dirname, 'migrations')
  },
  seeds: {
    directory: path.resolve(__dirname, 'seeds')
  },
  useNullAsDefault: true
};

module.exports = config;
