// Abre apenas uma campanha por vez. Cada retrato tem um caminho próprio.
const temporadas = document.querySelectorAll('.temporada-expansivel');

function mostrarRetrato(retrato, imagem) {
    imagem.onload = function() { retrato.classList.add('com-foto'); };
    imagem.onerror = function() {
        retrato.classList.remove('com-foto');
        imagem.remove();
    };
    if (imagem.complete && imagem.naturalWidth > 0) retrato.classList.add('com-foto');
    if (imagem.complete && imagem.naturalWidth === 0) imagem.remove();
}

function carregarRetratos(temporada) {
    const retratos = temporada.querySelectorAll('.personagem-retrato[data-arte-local]');
    for (let i = 0; i < retratos.length; i++) {
        const retrato = retratos[i];
        if (retrato.dataset.carregado) continue;
        retrato.dataset.carregado = 'sim';
        const imagemExistente = retrato.querySelector('img');
        if (imagemExistente) {
            mostrarRetrato(retrato, imagemExistente);
            continue;
        }
        // Somente carregar arquivos cuja origem foi conferida.
        if (retrato.dataset.arteConfirmada !== 'sim') continue;
        const imagem = document.createElement('img');
        imagem.alt = 'Arte de RPG de ' + retrato.closest('.personagem-card').querySelector('strong').textContent;
        imagem.loading = 'lazy';
        retrato.appendChild(imagem);
        imagem.onload = function() { retrato.classList.add('com-foto'); };
        imagem.onerror = function() { imagem.remove(); };
        imagem.src = retrato.dataset.arteLocal;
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
