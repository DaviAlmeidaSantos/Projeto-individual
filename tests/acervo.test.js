const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const acervo=require('../site/public/js/acervo-catalogo');
test('IDs de vídeo válidos e únicos nas campanhas mapeadas',()=>{
 const videos=acervo.videos.flat();
 assert.equal(videos.length,81);
 assert.equal(new Set(videos).size,videos.length);
 assert.ok(videos.every(v=>/^[a-zA-Z0-9_-]{11}$/.test(v)));
});
test('catálogo e migração possuem IDs estáveis',()=>{
 for(const lista of [acervo.livros,acervo.produtos])assert.equal(new Set(lista.map(x=>x.id)).size,lista.length);
 const sql=fs.readFileSync(path.join(__dirname,'../src/database/migracao-acervo.sql'),'utf8');
 assert.match(sql,/CREATE TABLE IF NOT EXISTS usuario_acervo/);
 assert.doesNotMatch(sql,/DROP TABLE|TRUNCATE/i);
});
