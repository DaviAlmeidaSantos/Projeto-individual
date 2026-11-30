
var acervo = require('../../site/public/js/acervo-catalogo');
var cache = null, validade = 0, carregando = null;
function normalizar(s) {
    return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}
async function json(url) {
    var r=await fetch(url,{signal:AbortSignal.timeout(7000),headers:{Accept:'application/json'}});
    if(!r.ok)throw new Error('Catálogo indisponível');
    return r.json();
}
function imagemSegura(url) {
    try { var u=new URL(url); return u.protocol==='https:' && (u.hostname==='jamboeditora.com.br'||u.hostname.endsWith('.jamboeditora.com.br')||u.hostname==='cdn.shopify.com'||u.hostname==='ordostudios.com')?u.href:null; } catch(e){return null;}
}
async function carregar() {
    var resultado={livro:{},produto:Object.fromEntries(acervo.produtos.filter(p=>p.imagem).map(p=>[p.id,p.imagem]))};
    var consultas=acervo.livros.map(async livro=>{
        try {
            var items=await json('https://jamboeditora.com.br/wp-json/wc/store/v1/products?per_page=20&search='+encodeURIComponent(livro.busca));
            var alvo=normalizar(livro.busca);
            var item=items.find(x=>normalizar(x.name)===alvo)||items.find(x=>!normalizar(x.name).startsWith('pacote')&&normalizar(x.name).includes(alvo));
            if(item){var img=imagemSegura(item.images?.[0]?.src);if(img)resultado.livro[livro.id]=img;}
        } catch(e){}
    });
    consultas.push((async()=>{
        try {
            var data=await json('https://ordostudios.com/collections/all/products.json?limit=100');
            for(var p of acervo.produtos){
                var item=data.products.find(x=>normalizar(x.title)===normalizar(p.nome));
                var img=imagemSegura(item?.images?.[0]?.src);
                if(img && !resultado.produto[p.id])resultado.produto[p.id]=img;
            }
        } catch(e){}
    })());
    await Promise.all(consultas);
    return resultado;
}
async function capas(req,res) {
    if(cache && Date.now()<validade)return res.json(cache);
    if(!carregando)carregando=carregar().then(r=>{cache=r;validade=Date.now()+3600000;return r;}).finally(()=>carregando=null);
    try {res.json(await carregando);} catch(e){res.json({livro:{},produto:{}});}
}
module.exports={capas};
