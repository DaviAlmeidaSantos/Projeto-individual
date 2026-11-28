var database = require('../database/config');
function buscarPorEmail(email) {
    return database.executar('SELECT id, nome, email, senha_hash FROM usuario WHERE email = ?', [email]);
}
function buscarPorId(id) {
    return database.executar('SELECT id, nome, email FROM usuario WHERE id = ?', [id]);
}
function cadastrar(nome, email, hash) {
    return database.executar('INSERT INTO usuario (nome, email, senha_hash) VALUES (?, ?, ?)', [nome, email, hash]);
}
module.exports = { buscarPorEmail: buscarPorEmail, buscarPorId: buscarPorId, cadastrar: cadastrar };
