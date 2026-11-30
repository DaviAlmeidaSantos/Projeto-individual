var database = require('../database/config');
function campanhas() {
    return database.executar('SELECT c.id, c.nome, c.tipo, c.imagem, COUNT(e.id) AS total FROM campanha c LEFT JOIN episodio e ON e.fk_campanha = c.id GROUP BY c.id, c.nome, c.tipo, c.imagem ORDER BY c.ordem');
}
function episodios() {
    return database.executar('SELECT id, fk_campanha AS campanhaId, numero, titulo, descricao, imagem FROM episodio ORDER BY fk_campanha, numero');
}
function materiais() {
    return database.executar('SELECT id, nome, tipo FROM material ORDER BY id');
}
function progressoEpisodios(usuarioId) {
    return database.executar('SELECT fk_episodio AS episodioId, assistido, nota, favorito, tempo, atualizado_em AS atualizadoEm FROM usuario_episodio WHERE fk_usuario = ? ORDER BY atualizado_em DESC, fk_episodio DESC', [usuarioId]);
}
function progressoMateriais(usuarioId) {
    return database.executar('SELECT fk_material AS materialId, status, pagina, posicao_desejo AS posicaoDesejo FROM usuario_material WHERE fk_usuario = ?', [usuarioId]);
}
function existeEpisodio(id) { return database.executar('SELECT id FROM episodio WHERE id = ?', [id]); }
function existeMaterial(id) { return database.executar('SELECT id FROM material WHERE id = ?', [id]); }
function salvarEpisodio(usuarioId, episodioId, assistido, nota, favorito, tempo) {
    return database.executar('INSERT INTO usuario_episodio (fk_usuario, fk_episodio, assistido, nota, favorito, tempo) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE assistido = VALUES(assistido), nota = VALUES(nota), favorito = VALUES(favorito), tempo = VALUES(tempo), atualizado_em = CURRENT_TIMESTAMP', [usuarioId, episodioId, assistido, nota, favorito, tempo]);
}
function materialAtual(usuarioId, materialId) {
    return database.executar('SELECT status, posicao_desejo AS posicaoDesejo FROM usuario_material WHERE fk_usuario = ? AND fk_material = ?', [usuarioId, materialId]);
}
function proximaPosicao(usuarioId) {
    return database.executar("SELECT COALESCE(MAX(posicao_desejo), 0) + 1 AS proxima FROM usuario_material WHERE fk_usuario = ? AND status = 'desejado'", [usuarioId]);
}
function salvarMaterial(usuarioId, materialId, status, pagina, posicao) {
    if (status == 'disponivel') return database.executar('DELETE FROM usuario_material WHERE fk_usuario = ? AND fk_material = ?', [usuarioId, materialId]);
    return database.executar('INSERT INTO usuario_material (fk_usuario, fk_material, status, pagina, posicao_desejo) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status), pagina = VALUES(pagina), posicao_desejo = VALUES(posicao_desejo), atualizado_em = CURRENT_TIMESTAMP', [usuarioId, materialId, status, pagina, posicao]);
}
function ordenarDesejos(usuarioId, ordem) {
    var sql = 'UPDATE usuario_material SET posicao_desejo = CASE fk_material ';
    var parametros = [];
    for (var i = 0; i < ordem.length; i++) { sql += ' WHEN ? THEN ? '; parametros.push(ordem[i], i + 1); }
    sql += " END WHERE fk_usuario = ? AND status = 'desejado' AND fk_material IN (" + ordem.map(function () { return '?'; }).join(',') + ')';
    parametros.push(usuarioId);
    for (var i = 0; i < ordem.length; i++) parametros.push(ordem[i]);
    return database.executar(sql, parametros);
}
module.exports = { campanhas, episodios, materiais, progressoEpisodios, progressoMateriais, existeEpisodio, existeMaterial, salvarEpisodio, materialAtual, proximaPosicao, salvarMaterial, ordenarDesejos };

function registrosAcervo(usuarioId) {
    return database.executar('SELECT categoria, item_id AS itemId, nota, comentario, status FROM usuario_acervo WHERE fk_usuario = ?', [usuarioId]);
}
function salvarAcervo(usuarioId, categoria, id, nota, comentario, status) {
    return database.executar('INSERT INTO usuario_acervo (fk_usuario,categoria,item_id,nota,comentario,status) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE nota=VALUES(nota), comentario=VALUES(comentario), status=VALUES(status)', [usuarioId,categoria,id,nota,comentario,status]);
}
module.exports.registrosAcervo = registrosAcervo;
module.exports.salvarAcervo = salvarAcervo;
