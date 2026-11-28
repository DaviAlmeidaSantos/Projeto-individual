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
    assert.match(html, /mostrarJogadores/);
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
