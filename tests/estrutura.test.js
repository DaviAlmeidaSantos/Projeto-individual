var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var pasta = path.join(__dirname, '..');
function ler(arquivo) { return fs.readFileSync(path.join(pasta, arquivo), 'utf8'); }

test('banco contém seis tabelas e relacionamentos de usuário', function () {
    var sql = ler('src/database/script-tabelas.sql');
    for (var nome of ['usuario','campanha','episodio','usuario_episodio','material','usuario_material']) {
        assert.match(sql, new RegExp('CREATE TABLE IF NOT EXISTS ' + nome + ' \\('));
    }
    assert.match(sql, /PRIMARY KEY \(fk_usuario, fk_episodio\)/);
    assert.match(sql, /PRIMARY KEY \(fk_usuario, fk_material\)/);
});

test('catálogo inicial reúne dez campanhas, incluindo as temporadas extras', function () {
    var sql = ler('src/database/script-tabelas.sql');
    for (var nome of ['A Ordem Paranormal', 'O Segredo na Floresta', 'Desconjuração', 'Calamidade', 'O Segredo na Ilha', 'Sinais do Outro Lado', 'Quarentena', 'Natal Macabro', 'Hexatombe', 'A Vigília']) {
        assert.ok(sql.includes(nome), 'Ausente: ' + nome);
    }
    var registrosEpisodios = sql.split('INSERT INTO episodio')[1].split('ON DUPLICATE KEY')[0];
    var ocorrencias = registrosEpisodios.match(/^ \(\d+, \d+, \d+,/gm) || [];
    assert.equal(ocorrencias.length, 84);
});

test('frontend comunica com a API e não mostra progresso inventado ao entrar', function () {
    var html = ler('site/dashboard.html');
    for (var caminho of ['/api/catalogo', '/api/meus-dados', '/api/episodios/', '/api/materiais/', '/api/desejos/ordenar', '/usuarios/perfil']) {
        assert.ok(html.includes(caminho), 'Endpoint ausente: ' + caminho);
    }
    assert.match(html, /<h3 id="kpi_campanha">Nenhum episódio em andamento<\/h3>/);
    assert.match(html, /id="kpi_desejo">Sua lista está vazia/);
    assert.match(html, /for \(let i = 0;/);
});

test('JavaScript inline de todas as páginas está sintaticamente válido', function () {
    for (var pagina of ['index.html', 'dashboard.html', 'login.html', 'cadastro.html']) {
        var html = ler('site/' + pagina);
        var trechos = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
        for (var trecho of trechos) {
            assert.doesNotThrow(function () { new vm.Script(trecho[1]); }, pagina);
        }
    }
});

test('servidor expõe arquivos do site e endpoint para verificar conexão', function () {
    var app = ler('app.js');
    var rotas = ler('src/routes/arquivo.js');
    assert.match(app, /app\.use\('\/api', require\('\.\/src\/routes\/arquivo'\)\)/);
    assert.match(app, /app\.use\('\/usuarios', require\('\.\/src\/routes\/usuarios'\)\)/);
    assert.match(app, /'dashboard\.html'/);
    assert.match(rotas, /router\.get\('\/saude', controller\.saude\)/);
});
