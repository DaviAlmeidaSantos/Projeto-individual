const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const temas=require('../site/public/js/temas-catalogo');
test('dez temas únicos incluindo Vigília padrão',()=>{assert.equal(temas.length,10);assert.equal(new Set(temas.map(t=>t.id)).size,10);assert.equal(temas[0].id,'vigilia');});
test('CSS possui as nove paletas alternativas',()=>{const css=fs.readFileSync(path.join(__dirname,'../site/public/css/temas.css'),'utf8');for(const t of temas.slice(1))assert.ok(css.includes('html[data-tema="'+t.id+'"]'));});
