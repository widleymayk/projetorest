const usuarioService = require('../services/UsuarioService');

class UsuarioController {
    async listarTodos(req, res) {
        try {
            const usuarios = usuarioService.listarTodos();
            return res.status(200).json(usuarios);
        } catch (erro) {
            return res.status(500).json({ erro: 'Erro ao listar usuários: ' + erro.message });
        }
    }

    async buscarPorId(req, res) {
        try {
            const id = req.params.id;
            const usuario = usuarioService.buscarPorId(id);
            
            if (!usuario) {
                return res.status(404).json({ erro: 'Usuário não encontrado' });
            }
            
            return res.status(200).json(usuario);
        } catch (erro) {
            return res.status(500).json({ erro: 'Erro ao buscar usuário: ' + erro.message });
        }
    }

    async criar(req, res) {
        try {
            const dadosUsuario = req.body;
            const novoUsuario = usuarioService.criar(dadosUsuario);
            return res.status(201).json(novoUsuario);
        } catch (erro) {
            return res.status(400).json({ erro: 'Erro ao criar usuário: ' + erro.message });
        }
    }

    async atualizar(req, res) {
        try {
            const id = req.params.id;
            const dadosUsuario = req.body;
            const usuarioAtualizado = usuarioService.atualizar(id, dadosUsuario);
            return res.status(200).json(usuarioAtualizado);
        } catch (erro) {
            return res.status(400).json({ erro: 'Erro ao atualizar usuário: ' + erro.message });
        }
    }

    async remover(req, res) {
        try {
            const id = req.params.id;
            const usuarioRemovido = usuarioService.remover(id);
            return res.status(200).json(usuarioRemovido);
        } catch (erro) {
            return res.status(400).json({ erro: 'Erro ao remover usuário: ' + erro.message });
        }
    }
}

module.exports = new UsuarioController();