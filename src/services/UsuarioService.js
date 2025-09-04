const Usuario = require('../models/Usuario');
const usuarioRepository = require('../repositories/UsuarioRepository');

class UsuarioService {
    listarTodos() {
        return usuarioRepository.listarTodos();
    }

    buscarPorId(id) {
        return usuarioRepository.buscarPorId(id);
    }

    criar(dadosUsuario) {
        // Validações de negócio podem ser feitas aqui
        if (!dadosUsuario.nome || !dadosUsuario.email || !dadosUsuario.senha) {
            throw new Error('Nome, email e senha são obrigatórios');
        }

        const novoUsuario = new Usuario(
            null,
            dadosUsuario.nome,
            dadosUsuario.email,
            dadosUsuario.senha
        );

        return usuarioRepository.adicionar(novoUsuario);
    }

    atualizar(id, dadosUsuario) {
        const usuarioExistente = usuarioRepository.buscarPorId(id);
        if (!usuarioExistente) {
            throw new Error('Usuário não encontrado');
        }

        return usuarioRepository.atualizar(id, dadosUsuario);
    }

    remover(id) {
        const usuarioExistente = usuarioRepository.buscarPorId(id);
        if (!usuarioExistente) {
            throw new Error('Usuário não encontrado');
        }

        return usuarioRepository.remover(id);
    }
}

module.exports = new UsuarioService();