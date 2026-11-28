let totais = [3, 16, 20, 12];
let assistidos = [0, 0, 0, 0];
let dadosSalvos = localStorage.getItem('arquivo_paranormal_episodios');

if (dadosSalvos) {
    try {
        let dados = JSON.parse(dadosSalvos);
        for (let i = 0; i < 4; i++) {
            if (typeof dados[i] == 'number' && dados[i] >= 0 && dados[i] <= totais[i] && dados[i] % 1 == 0) {
                assistidos[i] = dados[i];
            }
        }
    } catch (erro) {
        assistidos = [0, 0, 0, 0];
    }
}

function alterarEpisodios(temporada, quantidade) {
    let novoValor = assistidos[temporada] + quantidade;

    if (novoValor >= 0 && novoValor <= totais[temporada]) {
        assistidos[temporada] = novoValor;
        localStorage.setItem('arquivo_paranormal_episodios', JSON.stringify(assistidos));
        atualizarProgresso();
    }
}

function atualizarProgresso() {
    let totalAssistidos = 0;

    for (let i = 0; i < 4; i++) {
        totalAssistidos += assistidos[i];
        document.querySelector('#contador_' + i).textContent = assistidos[i];
        document.querySelector('#menos_' + i).disabled = assistidos[i] == 0;
        document.querySelector('#mais_' + i).disabled = assistidos[i] == totais[i];
    }

    let porcentagem = totalAssistidos / 51 * 100;
    document.querySelector('#total_assistidos').textContent = totalAssistidos;
    document.querySelector('#total_restantes').textContent = 51 - totalAssistidos;
    document.querySelector('#progresso_geral').textContent = porcentagem.toFixed(1).replace('.', ',') + '%';
    document.querySelector('#barra_geral').style.width = porcentagem + '%';
    document.querySelector('#mensagem_progresso').textContent = 'Você assistiu ' + totalAssistidos + ' de 51 episódios.';
}

atualizarProgresso();
