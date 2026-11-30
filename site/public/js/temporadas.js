// Consulta apenas os retratos da própria Ordem Paranormal Wiki.
const temporadas = document.querySelectorAll('.temporada-expansivel');
const wiki = 'https://ordemparanormal.fandom.com';
const paginasWiki = new Map();

function normalizar(valor) {
    return String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[_–—-]/g, ' ').replace(/[^a-z0-9 ]/g, ' ')
        .replace(/\s+/g, ' ').trim();
}

function campanhaDaAba(valor) {
    return normalizar(valor).replace(/^ordem paranormal /, '');
}

function abaCorreta(rotulo, campanha) {
    const texto = campanhaDaAba(rotulo);
    // Não aceitar adaptações, livros, formas alternativas ou outras campanhas.
    if (/graphic novel|quadrinho|livro|hq|iniciacao|parte [12]|pt [12]|flashback|token|miniatura/.test(texto)) return false;
    return texto === campanhaDaAba(campanha);
}

function urlDoRetrato(figura) {
    if (!figura) return '';
    const imagem = figura.querySelector('img');
    if (!imagem) return '';
    const link = figura.querySelector('a.image, a.image-thumbnail');
    const opcoes = [imagem.getAttribute('data-src'), imagem.getAttribute('src'), link && link.getAttribute('href')];
    for (let i = 0; i < opcoes.length; i++) {
        if (!opcoes[i]) continue;
        try {
            const url = new URL(opcoes[i], wiki);
            if (url.protocol !== 'https:' || !/^(static|vignette[0-9]*)\.wikia\.nocookie\.net$/.test(url.hostname)) continue;
            if (!/\/ordemparanormal\/images\//i.test(url.pathname)) continue;
            const nome = normalizar(decodeURIComponent(url.pathname));
            if (/graphic novel|quadrinho|livro de regras|iniciacao|sobrevivendo ao horror|miniatura|token/.test(nome)) continue;
            return url.href;
        } catch (erro) { /* endereço não reconhecido */ }
    }
    return '';
}

function selecionarRetrato(pagina, campanha) {
    const texto = typeof pagina.text === 'string' ? pagina.text : pagina.text && pagina.text['*'];
    if (!texto) return '';
    // Template inerte: não insere o HTML remoto no documento.
    const modelo = document.createElement('template');
    modelo.innerHTML = texto;
    const ficha = modelo.content.querySelector('.portable-infobox');
    if (!ficha) return '';
    const colecoes = ficha.querySelectorAll('.pi-image-collection, .pi-media-collection');
    for (let c = 0; c < colecoes.length; c++) {
        const colecao = colecoes[c];
        const abas = Array.from(colecao.querySelectorAll('.wds-tabs__tab, .pi-tab-link')).filter(function(aba) {
            return aba.closest('.pi-image-collection, .pi-media-collection') === colecao;
        });
        const paineis = Array.from(colecao.querySelectorAll('.wds-tab__content, .wds-tabs__content, .pi-image-collection-tab-content')).filter(function(painel) {
            return painel.closest('.pi-image-collection, .pi-media-collection') === colecao;
        });
        for (let i = 0; i < abas.length; i++) {
            if (abaCorreta(abas[i].textContent, campanha) && paineis[i]) {
                const url = urlDoRetrato(paineis[i].querySelector('figure.pi-image, .pi-image'));
                if (url) return url;
            }
        }
    }
    // Para personagem de uma única campanha, aceitar a imagem única da ficha
    // apenas se as categorias da própria wiki identificarem aquela campanha.
    const categorias = (pagina.categories || []).map(function(item) { return normalizar(item.category || item['*']); });
    const alvo = campanhaDaAba(campanha);
    const participacoes = categorias.filter(function(categoria) {
        return /^personagens (principais|coadjuvantes|secundarios|do mestre) em /.test(categoria);
    });
    const camp = participacoes.map(function(categoria) {
        return campanhaDaAba(categoria.replace(/^personagens (principais|coadjuvantes|secundarios|do mestre) em /, ''));
    });
    const unica = camp.includes(alvo) && camp.every(function(item) { return item === alvo; });
    if (!unica) return '';
    const figuras = ficha.querySelectorAll('figure.pi-image');
    if (!colecoes.length && figuras.length === 1) return urlDoRetrato(figuras[0]);
    // Algumas fichas têm apenas uma aba genérica explicitamente identificada como RPG.
    for (let c = 0; c < colecoes.length; c++) {
        const abas = colecoes[c].querySelectorAll('.wds-tabs__tab, .pi-tab-link');
        const paineis = colecoes[c].querySelectorAll('.wds-tab__content, .wds-tabs__content, .pi-image-collection-tab-content');
        for (let i = 0; i < abas.length; i++) {
            if (normalizar(abas[i].textContent) === 'rpg' && paineis[i]) {
                const url = urlDoRetrato(paineis[i].querySelector('figure.pi-image, .pi-image'));
                if (url) return url;
            }
        }
    }
    return '';
}

function consultarWiki(titulo) {
    if (!paginasWiki.has(titulo)) {
        const parametros = new URLSearchParams({
            action: 'parse', page: titulo, prop: 'text|categories', redirects: '1',
            format: 'json', formatversion: '2', origin: '*'
        });
        const consulta = fetch(wiki + '/api.php?' + parametros.toString())
            .then(function(resposta) {
                if (!resposta.ok) throw new Error('Wiki indisponível');
                return resposta.json();
            })
            .then(function(dados) {
                if (!dados.parse) throw new Error('Página não localizada');
                return dados.parse;
            });
        paginasWiki.set(titulo, consulta);
        consulta.catch(function() { paginasWiki.delete(titulo); });
    }
    return paginasWiki.get(titulo);
}

async function carregarRetrato(retrato) {
    if (retrato.dataset.estado === 'carregando' || retrato.dataset.estado === 'pronto') return;
    const aviso = retrato.querySelector('.personagem-sem-foto');
    retrato.dataset.estado = 'carregando';
    aviso.textContent = 'Consultando a Wiki...';
    try {
        const pagina = await consultarWiki(retrato.dataset.wikiTitulo);
        const url = selecionarRetrato(pagina, retrato.dataset.wikiCampanha);
        if (!url) {
            aviso.textContent = 'Retrato desta campanha não localizado';
            retrato.dataset.estado = 'pendente';
            return;
        }
        const imagem = document.createElement('img');
        imagem.alt = retrato.dataset.wikiTitulo + ' — ' + retrato.dataset.wikiCampanha;
        imagem.loading = 'lazy';
        imagem.onload = function() {
            retrato.classList.add('com-foto');
            retrato.dataset.estado = 'pronto';
        };
        imagem.onerror = function() {
            imagem.remove();
            aviso.textContent = 'Imagem da Wiki indisponível';
            retrato.dataset.estado = 'pendente';
        };
        retrato.appendChild(imagem);
        imagem.src = url;
    } catch (erro) {
        aviso.textContent = 'Wiki indisponível. Consulte o link do personagem.';
        retrato.dataset.estado = 'pendente';
    }
}

async function carregarRetratos(temporada) {
    const retratos = Array.from(temporada.querySelectorAll('[data-wiki-titulo]'));
    // Consulta em pequenos lotes e somente quando a campanha é aberta.
    for (let i = 0; i < retratos.length; i += 3) {
        if (!temporada.open) break;
        await Promise.all(retratos.slice(i, i + 3).map(carregarRetrato));
    }
}

for (let i = 0; i < temporadas.length; i++) {
    temporadas[i].addEventListener('toggle', function() {
        if (!temporadas[i].open) return;
        for (let j = 0; j < temporadas.length; j++) {
            if (i !== j) temporadas[j].open = false;
        }
        carregarRetratos(temporadas[i]);
    });
}
