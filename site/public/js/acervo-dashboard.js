
let anotacoesAcervo = [];
let imagensAcervo = {livro:{},produto:Object.fromEntries(acervoCatalogo.produtos.filter(p=>p.imagem).map(p=>[p.id,p.imagem]))};
function escaparAcervo(valor) {
    return String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function registroAcervo(categoria,id) {
    return anotacoesAcervo.find(x=>x.categoria===categoria && Number(x.itemId)===id) ||
        {categoria,itemId:id,nota:0,comentario:'',status:'disponivel'};
}
async function iniciarAcervo() {
    if(modoDemo) {
        try { const r=JSON.parse(localStorage.getItem('arquivo_demo_acervo')||'[]'); if(Array.isArray(r)) anotacoesAcervo=r; } catch(e) {}
    } else {
        anotacoesAcervo=await consultarApi('/api/acervo');
    }
    // As capas são consultadas no catálogo público da editora/loja; não são baixadas para o repositório.
    fetch('/api/capas-acervo').then(r=>r.ok?r.json():null).then(r=>{
        if(!r)return;
        imagensAcervo={livro:{...imagensAcervo.livro,...r.livro},produto:{...r.produto,...imagensAcervo.produto}};
        document.querySelectorAll('[data-capa-acervo]').forEach(img=>{
            const [cat,id]=img.dataset.capaAcervo.split(':');
            const capa=imagensAcervo[cat]?.[id];
            if(capa) img.src=capa;
        });
    }).catch(()=>{});
}
function capaAcervo(categoria,id) {
    const imagem=imagensAcervo[categoria]?.[id] || 'public/assets/ordem-paranormal-logo.png';
    return '<img class="capa-acervo" data-capa-acervo="'+categoria+':'+id+'" src="'+escaparAcervo(imagem)+'" alt="Capa ou imagem de referência" loading="lazy" onerror="this.onerror=null;this.src=\'public/assets/ordem-paranormal-logo.png\'">';
}
function formularioAcervo(categoria,id,avaliar) {
    const r=registroAcervo(categoria,id), chave=categoria+'_'+id;
    let notas='';
    if(avaliar) {
        notas='<label for="nota_'+chave+'">AVALIAÇÃO</label><select id="nota_'+chave+'">';
        for(let n=0;n<=5;n++) notas+='<option value="'+n+'" '+(n===Number(r.nota)?'selected':'')+'>'+(n===0?'Sem avaliação':'★'.repeat(n)+' ('+n+'/5)')+'</option>';
        notas+='</select>';
    }
    return '<details class="anotacao-acervo"><summary>'+(avaliar?'AVALIAÇÃO E COMENTÁRIOS':'MEUS COMENTÁRIOS')+'</summary>'+notas+
        '<label for="comentario_'+chave+'">COMENTÁRIO PESSOAL</label><textarea id="comentario_'+chave+'" maxlength="2000" rows="4" placeholder="Escreva sua opinião...">'+escaparAcervo(r.comentario)+'</textarea>'+
        '<button type="button" onclick="salvarComentarioAcervo(\''+categoria+'\','+id+')">SALVAR COMENTÁRIO</button><p class="mensagem" role="status" id="retorno_'+chave+'"></p></details>';
}
async function gravarAcervo(r) {
    if(!modoDemo) await consultarApi('/api/acervo/'+r.categoria+'/'+r.itemId,'PUT',{nota:r.nota,comentario:r.comentario,status:r.status});
    const proximo=anotacoesAcervo.filter(x=>!(x.categoria===r.categoria&&Number(x.itemId)===r.itemId));
    proximo.push(r);
    if(modoDemo) localStorage.setItem('arquivo_demo_acervo',JSON.stringify(proximo));
    anotacoesAcervo=proximo;
}
async function salvarComentarioAcervo(categoria,id) {
    const chave=categoria+'_'+id, retorno=document.getElementById('retorno_'+chave), campo=document.getElementById('comentario_'+chave), nota=document.getElementById('nota_'+chave);
    const anterior=registroAcervo(categoria,id);
    try {
        await gravarAcervo({...anterior,comentario:campo.value.trim(),nota:nota?Number(nota.value):0});
        retorno.textContent='Salvo!';
    } catch(e) { retorno.textContent='Não foi possível salvar: '+e.message; }
}
async function alterarProduto(id,status) {
    const anterior=registroAcervo('produto',id), msg=document.getElementById(abaAtual==='desejos'?'msg_desejos_gerais':'msg_produtos');
    if (salvandoDados) return;
    if(anterior.status==='possui' && status!=='possui' && anterior.comentario && !confirm('Mudar o status removerá o comentário deste produto. Continuar?')) {renderizarProdutos();return;}
    salvandoDados=true;
    try {
        await gravarAcervo({...anterior,status,comentario:status==='possui'?anterior.comentario:'',nota:0});
        renderizarProdutos();atualizarVisaoGeral();msg.textContent='Produto atualizado.';
    } catch(e) {renderizarProdutos();msg.textContent='Não foi possível salvar: '+e.message;} finally {salvandoDados=false; if(abaAtual==='desejos')renderizarDesejosGerais();}
}
function renderizarProdutos() {
    const grupos={disponivel:'CATÁLOGO',desejado:'QUERO COMPRAR',comprado:'JÁ COMPREI / AGUARDANDO',possui:'MINHA COLEÇÃO / JÁ TENHO'};
    let html='';
    for(const status of Object.keys(grupos)) {
        let cards='';
        for(const p of acervoCatalogo.produtos) {
            const r=registroAcervo('produto',p.id);
            if(r.status!==status)continue;
            let opcoes='';
            for(const s of Object.keys(grupos))opcoes+='<option value="'+s+'" '+(s===status?'selected':'')+'>'+grupos[s]+'</option>';
            cards+='<article class="cartao cartao-livro"><div class="linha-livro">'+capaAcervo('produto',p.id)+'<div class="dados-livro"><h3>'+escaparAcervo(p.nome)+'</h3><p class="rotulo">'+escaparAcervo(p.tipo)+'</p></div></div><label for="produto_'+p.id+'">STATUS</label><select id="produto_'+p.id+'" onchange="alterarProduto('+p.id+',this.value)">'+opcoes+'</select>'+(status==='possui'?formularioAcervo('produto',p.id,false):'')+'</article>';
        }
        html+='<h2 class="titulo-secao">'+grupos[status]+'</h2><div class="grade-livros">'+(cards||'<p class="vazio">Nenhum produto nesta lista.</p>')+'</div>';
    }
    document.getElementById('colecao_produtos').innerHTML=html;
}

function produtosDesejados(){
    return acervoCatalogo.produtos.filter(p=>registroAcervo('produto',p.id).status==='desejado');
}
function renderizarDesejosGerais(){
    const livros=listaDesejos.map(i=>({item:materiais[i],indice:i}));
    const produtos=produtosDesejados();
    document.getElementById('desejos_livros').innerHTML=livros.map(({item,indice},pos)=>'<article class="cartao cartao-livro"><div class="linha-livro">'+capaAcervo('livro',item.id)+'<div><h3>'+escaparAcervo(item.nome)+'</h3><p class="rotulo">'+(pos+1)+'º NA LISTA DE LEITURAS</p></div></div><div class="acoes-livro"><button onclick="moverDesejo('+pos+',-1)" '+(pos===0?'disabled':'')+'>↑ PRIORIDADE</button><button onclick="moverDesejo('+pos+',1)" '+(pos===livros.length-1?'disabled':'')+'>↓ PRIORIDADE</button><button onclick="alterarStatusMaterial('+indice+',\'lendo\')">COMEÇAR LEITURA</button><button onclick="alterarStatusMaterial('+indice+',\'disponivel\')">REMOVER</button></div></article>').join('')||'<p class="vazio">Nenhuma leitura desejada.</p>';
    document.getElementById('desejos_produtos').innerHTML=produtos.map(p=>'<article class="cartao cartao-livro"><div class="linha-livro">'+capaAcervo('produto',p.id)+'<div><h3>'+escaparAcervo(p.nome)+'</h3><p class="rotulo">QUERO COMPRAR</p></div></div><div class="acoes-livro"><button onclick="alterarProduto('+p.id+',\'comprado\')">JÁ COMPREI</button><button onclick="alterarProduto('+p.id+',\'disponivel\')">REMOVER</button></div></article>').join('')||'<p class="vazio">Nenhum produto desejado. Adicione na aba Produtos.</p>';
}

async function renderizarTemas(){
    await window.temaPronto;
    const grade=document.getElementById('grade_temas');
    grade.innerHTML='';
    for(const t of temasArquivo){
        const botao=document.createElement('button');
        botao.className='tema-opcao';botao.type='button';botao.setAttribute('aria-pressed',String(document.documentElement.dataset.tema===t.id));
        const amostra=document.createElement('span');amostra.className='tema-amostra';
        for(const cor of [t.bg,t.accent,'#e5efee']){const faixa=document.createElement('span');faixa.style.backgroundColor=cor;amostra.appendChild(faixa);}
        const titulo=document.createElement('strong');titulo.textContent=t.nome;
        const nota=document.createElement('small');nota.textContent=t.id==='vigilia'?'Tema original do site':'Paleta inspirada na campanha';
        botao.append(amostra,titulo,nota);
        botao.onclick=async()=>{const msg=document.getElementById('msg_temas');if(salvandoDados)return;salvandoDados=true;
            try{await window.salvarTemaArquivo(t.id);msg.textContent='Tema salvo: '+t.nome;await renderizarTemas();}catch(e){msg.textContent=e.message;}finally{salvandoDados=false;}
        };
        grade.appendChild(botao);
    }
}
