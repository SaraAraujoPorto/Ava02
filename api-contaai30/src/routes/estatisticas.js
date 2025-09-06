// src/routes/estatisticas.js
const express = require('express');
const router = express.Router();
const estatisticasController = require('../controllers/estatisticasController');

// GET /api/estatisticas - Buscar estatísticas gerais
router.get('/', estatisticasController.buscarEstatisticas);

// POST /api/estatisticas/reset - Resetar estatísticas (para teste)
router.post('/reset', estatisticasController.resetarEstatisticas);

// GET /api/estatisticas/categorias - Estatísticas por categoria
router.get('/categorias', estatisticasController.buscarEstatisticasPorCategoria);

module.exports = router;