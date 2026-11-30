function inteiroPositivo(x) {
    return typeof x == 'number' && Number.isSafeInteger(x) && x > 0;
}
function tempoValido(tempo) {
    if (typeof tempo != 'string' || tempo.length > 8 || !/^\d{2}:\d{2}(:\d{2})?$/.test(tempo)) return false;
    var partes = tempo.split(':');
    if (Number(partes[partes.length - 1]) > 59) return false;
    if (partes.length == 3 && Number(partes[1]) > 59) return false;
    return true;
}
function requisitosSenha(senha) {
    return {
        tamanho: senha.length >= 8 && senha.length <= 128,
        numero: /[0-9]/.test(senha),
        especial: /[^\p{L}\p{N}\s]/u.test(senha),
        maiuscula: /\p{Lu}/u.test(senha),
        minuscula: /\p{Ll}/u.test(senha)
    };
}
function senhaValida(senha) {
    return typeof senha === 'string' && Object.values(requisitosSenha(senha)).every(Boolean);
}
module.exports = { senhaValida: senhaValida, inteiroPositivo: inteiroPositivo, tempoValido: tempoValido };
