var crypto = require('crypto');
var util = require('util');
var scrypt = util.promisify(crypto.scrypt);
var usuarioModel = require('../models/usuarioModel');
var autenticacao = require('../utils/autenticacao');
var validacao = require('../utils/validacao');

async function cadastrar(req, res) {
    var dados = req.body || {};
    var nome = String(dados.nomeServer || '').trim();
    var email = String(dados.emailServer || '').trim().toLowerCase();
    var senha = dados.senhaServer;
    if (nome.length < 2 || nome.length > 60 || email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !validacao.senhaValida(senha)) {
        return res.status(400).json({ mensagem: 'Informe nome, e-mail válido e senha de 8 a 128 caracteres, com número, caractere especial, maiúscula e minúscula.' });
    }
    try {
        var jaExiste = await usuarioModel.buscarPorEmail(email);
        if (jaExiste.length) return res.status(409).json({ mensagem: 'E-mail já cadastrado.' });
        var sal = crypto.randomBytes(16).toString('hex');
        var derivada = await scrypt(senha, sal, 64);
        await usuarioModel.cadastrar(nome, email, sal + ':' + derivada.toString('hex'));
        res.status(201).json({ mensagem: 'Cadastro realizado. Entre com seu e-mail e senha.' });
    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') return res.status(409).json({ mensagem: 'E-mail já cadastrado.' });
        console.error('Erro no cadastro:', erro.message);
        res.status(500).json({ mensagem: 'Não foi possível criar o cadastro.' });
    }
}
async function autenticar(req, res) {
    var dados = req.body || {};
    var email = String(dados.emailServer || '').trim().toLowerCase();
    var senha = dados.senhaServer;
    if (typeof senha != 'string' || senha.length > 128 || email.length > 150) return res.status(400).json({ mensagem: 'E-mail ou senha inválidos.' });
    try {
        var usuarios = await usuarioModel.buscarPorEmail(email);
        if (usuarios.length != 1) return res.status(403).json({ mensagem: 'E-mail ou senha incorretos.' });
        var usuario = usuarios[0];
        var partes = usuario.senha_hash.split(':');
        if (partes.length != 2) return res.status(403).json({ mensagem: 'E-mail ou senha incorretos.' });
        var armazenada = Buffer.from(partes[1], 'hex');
        var derivada = await scrypt(senha, partes[0], 64);
        if (armazenada.length != derivada.length || !crypto.timingSafeEqual(armazenada, derivada)) {
            return res.status(403).json({ mensagem: 'E-mail ou senha incorretos.' });
        }
        res.json({ id: usuario.id, nome: usuario.nome, email: usuario.email, token: autenticacao.gerarToken(usuario) });
    } catch (erro) {
        console.error('Erro no login:', erro.message);
        res.status(500).json({ mensagem: 'Não foi possível realizar o login.' });
    }
}
async function perfil(req, res) {
    try {
        var usuarios = await usuarioModel.buscarPorId(req.usuarioId);
        if (!usuarios.length) return res.status(404).json({ mensagem: 'Usuário não encontrado.' });
        res.json(usuarios[0]);
    } catch (erro) {
        res.status(500).json({ mensagem: 'Não foi possível carregar seu perfil.' });
    }
}
module.exports = { cadastrar: cadastrar, autenticar: autenticar, perfil: perfil };
