var crypto = require('crypto');
var segredo = process.env.AUTH_SECRET;
if (!segredo || segredo == 'COLOQUE_UMA_CHAVE_ALEATORIA_LONGA_AQUI') {
    console.warn('AVISO: configure AUTH_SECRET no .env; tokens serão invalidados após reiniciar.');
    segredo = crypto.randomBytes(32).toString('hex');
}
function gerarToken(usuario) {
    var dados = Buffer.from(JSON.stringify({ id: usuario.id, exp: Date.now() + 8 * 60 * 60 * 1000 })).toString('base64url');
    var assinatura = crypto.createHmac('sha256', segredo).update(dados).digest('base64url');
    return dados + '.' + assinatura;
}
function verificarToken(token) {
    if (!token || typeof token != 'string' || token.length > 2048) return null;
    var partes = token.split('.');
    if (partes.length != 2) return null;
    var assinatura = crypto.createHmac('sha256', segredo).update(partes[0]).digest('base64url');
    var esperado = Buffer.from(assinatura);
    var recebido = Buffer.from(partes[1]);
    if (esperado.length != recebido.length || !crypto.timingSafeEqual(esperado, recebido)) return null;
    try {
        var dados = JSON.parse(Buffer.from(partes[0], 'base64url').toString('utf8'));
        if (!Number.isSafeInteger(dados.id) || dados.id < 1 || !Number.isFinite(dados.exp) || dados.exp <= Date.now()) return null;
        return dados;
    } catch (erro) { return null; }
}
function obrigatoria(req, res, next) {
    var autorizacao = req.headers.authorization || '';
    var dados = verificarToken(autorizacao.startsWith('Bearer ') ? autorizacao.slice(7) : '');
    if (!dados) return res.status(401).json({ mensagem: 'Sessão expirada. Faça login novamente.' });
    req.usuarioId = dados.id;
    next();
}
module.exports = { gerarToken: gerarToken, verificarToken: verificarToken, obrigatoria: obrigatoria };
