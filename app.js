require('dotenv').config();
var express = require('express');
var path = require('path');
var app = express();
var porta = Number(process.env.APP_PORT) || 3333;

app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false }));
app.use('/public', express.static(path.join(__dirname, 'site', 'public')));

// Somente as páginas públicas são servidas: arquivos .env e src não ficam expostos.
var paginas = [
    'index.html', 'dashboard.html', 'login.html', 'cadastro.html',
    'temporadas.html', 'progresso.html', 'universo.html', 'conheca.html',
    'por-tras-do-paranormal.html', 'diario-do-arnaldo.html', 'links.html'
];
app.get('/', function (req, res) { res.sendFile(path.join(__dirname, 'site', 'index.html')); });
for (var i = 0; i < paginas.length; i++) {
    (function (pagina) {
        app.get('/' + pagina, function (req, res) { res.sendFile(path.join(__dirname, 'site', pagina)); });
    })(paginas[i]);
}

app.use('/usuarios', require('./src/routes/usuarios'));
app.use('/api', require('./src/routes/arquivo'));

app.use(function (erro, req, res, next) {
    console.error('Erro na API:', erro.message);
    if (erro.type == 'entity.parse.failed') return res.status(400).json({ mensagem: 'JSON inválido.' });
    res.status(500).json({ mensagem: 'Não foi possível concluir a operação.' });
});
app.listen(porta, function () {
    console.log('Arquivo Paranormal em http://' + (process.env.APP_HOST || 'localhost') + ':' + porta);
});
