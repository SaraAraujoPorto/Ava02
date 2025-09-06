// src/routes/respostas.js
const express = require('express');
const router = express.Router();
const respostasController = require('../controllers/respostasController');

// POST /api/respostas - Salvar resposta do usuário
router.post('/', respostasController.salvarResposta);

// GET /api/respostas - Buscar todas as respostas
router.get('/', respostasController.buscarRespostas);

module.exports = router;