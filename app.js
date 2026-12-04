
const express = require('express');
const path = require('path');
const router = require('./router');

const app = express();
const PORT = 3000;

// Configuração dos arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Configuração das rotas da API
app.use('/api', router);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
