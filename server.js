const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Configurar EJS como template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware para processar dados do formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Rota principal - exibe o formulário
app.get('/', (req, res) => {
    res.render('index');
});

// Rota para processar o envio do formulário
app.post('/enviar', (req, res) => {
    const { nome, sobrenome } = req.body;
    
    // Validar se os campos foram preenchidos
    if (!nome || !sobrenome) {
        return res.status(400).send('Por favor, preencha todos os campos.');
    }
    
    // Renderizar a página de resultado com os dados do usuário
    res.render('resultado', {
        nome: nome,
        sobrenome: sobrenome
    });
});

// Rota alternativa GET para o resultado (caso alguém tente acessar diretamente)
app.get('/resultado', (req, res) => {
    res.redirect('/');
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});