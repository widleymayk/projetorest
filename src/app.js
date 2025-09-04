const express = require('express');
const app = express();
const usuarioRoutes = require('./routes/usuarioRoutes');

// Middleware para processar JSON
app.use(express.json());

// Rotas
app.use('/api/usuarios', usuarioRoutes);

// Rota raiz
app.get('/', (req, res) => {
    res.send('API REST com Node.js e Express - Organizada por Camadas');
});

// Middleware para tratamento de erros
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ erro: 'Algo deu errado!' });
});

// Iniciar o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;