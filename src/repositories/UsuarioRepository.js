const Usuario = require('../models/Usuario');

class UsuarioRepository {
    constructor() {
        // Simulando um banco de dados com array
        this.usuarios = [];
        this.contador = 0;
        
        // Adicionando um usuário de exemplo
        this.adicionar(new Usuario(null, 'Admin', 'admin@exemplo.com', '123456'));
    }

    listarTodos() {
        return this.usuarios;
    }

    buscarPorId(id) {
        return this.usuarios.find(usuario => usuario.id === parseInt(id));
    }

    adicionar(usuario) {
        this.contador++;
        usuario.id = this.contador;
        this.usuarios.push(usuario);
        return usuario;
    }

    atualizar(id, dadosUsuario) {
        const index = this.usuarios.findIndex(usuario => usuario.id === parseInt(id));
        if (index !== -1) {
            const usuarioAtual = this.usuarios[index];
            const usuarioAtualizado = {
                ...usuarioAtual,
                nome: dadosUsuario.nome || usuarioAtual.nome,
                email: dadosUsuario.email || usuarioAtual.email,
                senha: dadosUsuario.senha || usuarioAtual.senha
            };
            this.usuarios[index] = usuarioAtualizado;
            return usuarioAtualizado;
        }
        return null;
    }

    remover(id) {
        const index = this.usuarios.findIndex(usuario => usuario.id === parseInt(id));
        if (index !== -1) {
            const usuarioRemovido = this.usuarios[index];
            this.usuarios.splice(index, 1);
            return usuarioRemovido;
        }
        return null;
    }
}

module.exports = new UsuarioRepository();