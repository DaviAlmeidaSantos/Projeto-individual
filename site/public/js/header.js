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
    if (typeof document.querySelector === 'function') {
        const menu = document.querySelector('.header .menu');
        let personalizar = document.getElementById('link_personalizar');
        if (logado && menu && !personalizar) {
            personalizar = document.createElement('a');
            personalizar.id = 'link_personalizar';
            personalizar.href = 'dashboard.html#personalizar';
            personalizar.textContent = 'PERSONALIZAR';
            menu.appendChild(personalizar);
        } else if (!logado && personalizar) personalizar.remove();
    }
}

atualizarAcessoHeader();
window.addEventListener('pageshow', atualizarAcessoHeader);
