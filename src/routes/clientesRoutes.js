// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const clientesController = require('../controllers/clientesController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /clientes - Listar todos os clientes
router.get('/', clientesController.listarTodos);

// GET /clientes/categoria/:categoria - Buscar por categoria
router.get('/nome/:nome', clientesController.buscarPorCategoria);

// GET /clientes/:id - Buscar produto específico por ID
router.get('/:id', clientesController.buscarPorId);

// POST /clientes - Criar novo produto
router.post('/', clientesController.criar);

// PUT /clientes/:id - Atualizar produto completo
router.put('/:id', clientesController.atualizar);

// DELETE /clientes/:id - Deletar produto
router.delete('/:id', clientesController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
