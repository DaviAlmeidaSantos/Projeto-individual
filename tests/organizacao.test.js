const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
test('páginas e documentação organizadas em pastas distintas', () => {
    assert.ok(fs.existsSync(path.join(root, 'site/index.html')));
    assert.ok(fs.existsSync(path.join(root, 'docs/FONTES.md')));
    assert.deepEqual(fs.readdirSync(root).filter(x => x.endsWith('.md')), ['README.md']);
    assert.equal(fs.readdirSync(root).filter(x => x.endsWith('.html')).length, 0);
});
test('dez retratos enviados e dez capas existem no site', () => {
    for (const pasta of ['jogadores', 'temporadas']) {
        assert.equal(fs.readdirSync(path.join(root, 'site/public/assets', pasta)).filter(x=>x.endsWith('.png')).length, 10);
    }
    const html = fs.readFileSync(path.join(root, 'site/por-tras-do-paranormal.html'), 'utf8');
    assert.doesNotMatch(html, /mostrarJogadores|abas-jogadores|galeria-jogadores/);
    assert.match(html, /id="perfis-jogadores"/);
    assert.match(html, /jogadores\/cellbit.png/);
    assert.doesNotMatch(html, /foto-jogador-placeholder/);
});
test('capas das campanhas cadastradas apontam para arquivos existentes', () => {
    const sql = fs.readFileSync(path.join(root,'src/database/script-tabelas.sql'),'utf8');
    const rows = sql.split('INSERT INTO campanha')[1].split('ON DUPLICATE KEY')[0];
    const paths = [...rows.matchAll(/public\/assets\/temporadas\/[^']+\.png/g)];
    assert.equal(paths.length,10);
    for (const p of paths) assert.ok(fs.existsSync(path.join(root,'site',p[0])));
});

test('header de acesso usa a sessão existente e não duplica o botão na home', () => {
    const vm = require('node:vm');
    const js = fs.readFileSync(path.join(root, 'site/public/js/header.js'), 'utf8');
    for (const [sessao, esperado] of [[{}, 'login.html'], [{arquivo_demo:'sim'}, 'dashboard.html'], [{arquivo_token:'token'}, 'dashboard.html']]) {
        const link = {href:'login.html', textContent:'ENTRAR'};
        vm.runInNewContext(js, {document:{getElementById:()=>link}, sessionStorage:{getItem:k=>sessao[k] || null}, window:{addEventListener:()=>{}}});
        assert.equal(link.href, esperado);
        assert.equal(link.textContent, esperado === 'dashboard.html' ? 'DASHBOARD' : 'ENTRAR');
    }
    for (const pagina of ['index','universo','conheca','temporadas','por-tras-do-paranormal','diario-do-arnaldo','links','cadastro']) {
        const html = fs.readFileSync(path.join(root, 'site', pagina + '.html'), 'utf8');
        assert.match(html, /id="acesso_header"/);
        assert.match(html, /public\/js\/header\.js/);
    }
});
