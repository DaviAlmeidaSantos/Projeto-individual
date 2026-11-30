var test = require('node:test');
var assert = require('node:assert/strict');
var autenticacao = require('../src/utils/autenticacao');
var validacao = require('../src/utils/validacao');

test('token de usuario assinado pode ser verificado', function () {
    var token = autenticacao.gerarToken({ id: 7 });
    assert.equal(autenticacao.verificarToken(token).id, 7);
});
test('token adulterado é recusado', function () {
    var token = autenticacao.gerarToken({ id: 2 });
    assert.equal(autenticacao.verificarToken(token + 'x'), null);
});
test('horarios válidos para o progresso dentro do episodio', function () {
    assert.equal(validacao.tempoValido('35:20'), true);
    assert.equal(validacao.tempoValido('01:25:30'), true);
    assert.equal(validacao.tempoValido('00:00'), true);
});
test('horarios inválidos são recusados', function () {
    assert.equal(validacao.tempoValido('01:99:30'), false);
    assert.equal(validacao.tempoValido('35:90'), false);
    assert.equal(validacao.tempoValido('12:3'), false);
    assert.equal(validacao.tempoValido(''), false);
});

test('senha do cadastro exige todos os requisitos', function () {
    assert.equal(validacao.senhaValida('Abcd@123'), true);
    for (const senha of ['Ab@1','abcdefgh','Abcdefgh','ABCD@123','abcd@123','Abcdefg1','Abcdefg@']) assert.equal(validacao.senhaValida(senha), false);
});
