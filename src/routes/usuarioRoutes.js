const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/UsuarioController');

// Rotas de usuários
router.get('/', usuarioController.listarTodos);
router.get('/:id', usuarioController.buscarPorId);
router.post('/', usuarioController.criar);
router.put('/:id', usuarioController.atualizar);
router.delete('/:id', usuarioController.remover);

module.exports = router;