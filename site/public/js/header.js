function atualizarAcessoHeader() {
    const botao = document.getElementById('acesso_header');
    if (!botao) return;

    let logado = false;
    try {
        logado = Boolean(sessionStorage.getItem('arquivo_token')) ||
            sessionStorage.getItem('arquivo_demo') === 'sim';
    } catch (erro) {
        logado = false;
    }

    botao.textContent = logado ? 'DASHBOARD' : 'ENTRAR';
    botao.href = logado ? 'dashboard.html' : 'login.html';
}

atualizarAcessoHeader();
window.addEventListener('pageshow', atualizarAcessoHeader);
