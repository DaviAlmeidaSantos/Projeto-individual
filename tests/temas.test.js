const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const temas=require('../site/public/js/temas-catalogo');
test('dez temas únicos incluindo Vigília padrão',()=>{assert.equal(temas.length,10);assert.equal(new Set(temas.map(t=>t.id)).size,10);assert.equal(temas[0].id,'vigilia');});
test('CSS possui as nove paletas alternativas',()=>{const css=fs.readFileSync(path.join(__dirname,'../site/public/css/temas.css'),'utf8');for(const t of temas.slice(1))assert.ok(css.includes('html[data-tema="'+t.id+'"]'));});

test('paletas alternativas: contrastes principais pelo menos 4,5:1',()=>{
 const lum=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[0.2126,0.7152,0.0722][i],0);
 const razao=(a,b)=>(Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);
 for(const p of temas.slice(1))for(const [a,b] of [[p.text,p.surface],[p.muted,p.surface],[p.accent,p.surface],[p.bg,p.accent]])assert.ok(razao(a,b)>=4.5,p.nome+' '+a+' / '+b);
});
