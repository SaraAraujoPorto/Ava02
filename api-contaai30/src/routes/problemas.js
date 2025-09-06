// ==============================================
// CONTAAI 30 - ROTAS DA API REST
// ava02/api-contaai30/src/routes/problemas.js
// ==============================================

const express = require('express');
const router = express.Router();
const problemasController = require('../controllers/problemasController');

// Rotas para curiosidades
router.get('/curiosidades', problemasController.getCuriosidades);

// Rotas para problemas
router.get('/problemas', problemasController.getProblemas);
router.get('/problemas/aleatorio', problemasController.getProblemaAleatorio);
router.get('/problemas/categoria/:categoria', problemasController.getProblemasPorCategoria);
router.get('/problemas/:id', problemasController.getProblema);

// Rotas para resultados
router.post('/resultados', problemasController.salvarResultado);
router.get('/estatisticas', problemasController.getEstatisticas);

module.exports = router;