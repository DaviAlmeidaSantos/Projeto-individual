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
module.exports = { inteiroPositivo: inteiroPositivo, tempoValido: tempoValido };
