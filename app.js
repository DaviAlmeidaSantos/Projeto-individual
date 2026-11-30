var arquivoEnv = require('./src/utils/ambiente');
var express = require('express');
var path = require('path');
var fs = require('fs');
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

// Preenche o login após o cadastro por POST. Não grava nem registra a senha.
function escaparAtributo(valor) {
    return valor.replace(/[&<>"']/g, function(c) {
        return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
    });
}
app.post('/login.html', function(req, res) {
    var dados = req.body || {};
    var email = typeof dados.email === 'string' ? dados.email.slice(0, 150) : '';
    var senha = typeof dados.senha === 'string' ? dados.senha.slice(0, 128) : '';
    res.set('Cache-Control', 'no-store, private');
    res.set('Pragma', 'no-cache');
    var html = fs.readFileSync(path.join(__dirname, 'site', 'login.html'), 'utf8');
    html = html.replace('id="ipt_email_login"', function() {
        return 'id="ipt_email_login" value="' + escaparAtributo(email) + '"';
    }).replace('id="ipt_senha_login"', function() {
        return 'id="ipt_senha_login" value="' + escaparAtributo(senha) + '"';
    });
    res.type('html').send(html);
});

app.use('/usuarios', require('./src/routes/usuarios'));
app.use('/api', require('./src/routes/arquivo'));

app.use(function (erro, req, res, next) {
    console.error('Erro na API:', erro.message);
    if (erro.type == 'entity.parse.failed') return res.status(400).json({ mensagem: 'JSON inválido.' });
    res.status(500).json({ mensagem: 'Não foi possível concluir a operação.' });
});
app.listen(porta, function () {
    console.log('Ambiente: ' + arquivoEnv + ' | MySQL: ' + process.env.DB_HOST + ':' + process.env.DB_PORT + ' | Banco: ' + process.env.DB_DATABASE);
    console.log('Arquivo Paranormal em http://' + (process.env.APP_HOST || 'localhost') + ':' + porta);
});
