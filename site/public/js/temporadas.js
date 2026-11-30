// Uma campanha aberta por vez. Carrega retratos externos somente ao expandir.
const temporadas = document.querySelectorAll('.temporada-expansivel');

function carregarRetratos(temporada) {
    if (temporada.dataset.retratosCarregados) return;
    const retratos = Array.from(temporada.querySelectorAll('[data-wiki-titulo]'));
    if (!retratos.length) return;
    temporada.dataset.retratosCarregados = 'sim';
    const titulos = retratos.map(function(retrato) { return retrato.dataset.wikiTitulo; });
    const parametros = new URLSearchParams({
        action: 'query', format: 'json', origin: '*', redirects: '1',
        prop: 'pageimages', piprop: 'thumbnail', pithumbsize: '500', pilicense: 'any',
        titles: titulos.join('|')
    });
    fetch('https://ordemparanormal.fandom.com/api.php?' + parametros.toString())
        .then(function(resposta) {
            if (!resposta.ok) throw new Error('Wiki indisponível');
            return resposta.json();
        })
        .then(function(dados) {
            const consulta = dados.query || {};
            const paginas = Object.values(consulta.pages || {});
            const normalizados = (consulta.normalized || []).concat(consulta.redirects || []);
            for (let i = 0; i < retratos.length; i++) {
                let titulo = titulos[i];
                for (let j = 0; j < normalizados.length; j++) {
                    if (normalizados[j].from === titulo) titulo = normalizados[j].to;
                }
                const pagina = paginas.find(function(item) { return item.title === titulo; });
                const url = pagina && pagina.thumbnail && pagina.thumbnail.source;
                if (!url || !/^https:\/\//.test(url)) continue;
                const img = document.createElement('img');
                img.alt = 'Arte de ' + titulos[i];
                img.loading = 'lazy';
                img.onload = function() { retratos[i].classList.add('com-foto'); };
                img.onerror = function() { img.remove(); };
                img.src = url;
                retratos[i].appendChild(img);
            }
        })
        .catch(function() { delete temporada.dataset.retratosCarregados; });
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
