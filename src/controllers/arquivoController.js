var model = require('../models/arquivoModel');
var database = require('../database/config');
var validar = require('../utils/validacao');
var inteiroPositivo = validar.inteiroPositivo;
var tempoValido = validar.tempoValido;
async function saude(req, res) {
    try {
        await database.executar('SELECT 1 AS conectado');
        res.json({ api: 'online', banco: 'conectado' });
    } catch (erro) {
        res.status(503).json({ api: 'online', banco: 'indisponivel' });
    }
}
async function catalogo(req, res) {
    try {
        var [campanhas, episodios, materiais] = await Promise.all([model.campanhas(), model.episodios(), model.materiais()]);
        res.json({ campanhas: campanhas, episodios: episodios, materiais: materiais });
    } catch (erro) { console.error(erro.message); res.status(500).json({ mensagem: 'Erro ao carregar catálogo.' }); }
}
async function meusDados(req, res) {
    try {
        var [episodios, materiais] = await Promise.all([model.progressoEpisodios(req.usuarioId), model.progressoMateriais(req.usuarioId)]);
        res.json({ episodios: episodios, materiais: materiais });
    } catch (erro) { console.error(erro.message); res.status(500).json({ mensagem: 'Erro ao carregar seu acompanhamento.' }); }
}
async function salvarEpisodio(req, res) {
    var id = Number(req.params.id);
    var b = req.body || {};
    if (!inteiroPositivo(id) || typeof b.assistido != 'boolean' || typeof b.favorito != 'boolean' || !Number.isInteger(b.nota) || b.nota < 0 || b.nota > 5 || typeof b.tempo != 'string' || (b.tempo != '' && !tempoValido(b.tempo))) {
        return res.status(400).json({ mensagem: 'Dados do episódio inválidos.' });
    }
    if ((b.assistido && b.tempo != '') || (!b.assistido && (b.nota > 0 || b.favorito))) {
        return res.status(400).json({ mensagem: 'Conclua o episódio para avaliar/favoritar. Um episódio concluído não tem tempo pendente.' });
    }
    try {
        var encontrou = await model.existeEpisodio(id);
        if (!encontrou.length) return res.status(404).json({ mensagem: 'Episódio não encontrado.' });
        await model.salvarEpisodio(req.usuarioId, id, b.assistido, b.nota, b.favorito, b.tempo);
        res.json({ mensagem: 'Acompanhamento salvo.' });
    } catch (erro) { console.error(erro.message); res.status(500).json({ mensagem: 'Erro ao salvar episódio.' }); }
}
async function salvarMaterial(req, res) {
    var id = Number(req.params.id);
    var b = req.body || {};
    if (!inteiroPositivo(id) || !['lido','lendo','desejado','disponivel'].includes(b.status) || !Number.isSafeInteger(b.pagina) || b.pagina < 0 || b.pagina > 100000) {
        return res.status(400).json({ mensagem: 'Dados do material inválidos.' });
    }
    try {
        var encontrou = await model.existeMaterial(id);
        if (!encontrou.length) return res.status(404).json({ mensagem: 'Material não encontrado.' });
        var posicao = null;
        if (b.status == 'desejado') {
            var atual = await model.materialAtual(req.usuarioId, id);
            if (atual.length && atual[0].status == 'desejado') posicao = atual[0].posicaoDesejo;
            else posicao = (await model.proximaPosicao(req.usuarioId))[0].proxima;
        }
        await model.salvarMaterial(req.usuarioId, id, b.status, b.pagina, posicao);
        res.json({ mensagem: 'Material salvo.', posicaoDesejo: posicao });
    } catch (erro) { console.error(erro.message); res.status(500).json({ mensagem: 'Erro ao salvar material.' }); }
}
async function ordenarDesejos(req, res) {
    var ordem = (req.body || {}).ordem;
    if (!Array.isArray(ordem) || ordem.length > 200 || !ordem.every(inteiroPositivo) || new Set(ordem).size != ordem.length) return res.status(400).json({ mensagem: 'Ordem inválida.' });
    try {
        var atuais = (await model.progressoMateriais(req.usuarioId)).filter(function (m) { return m.status == 'desejado'; });
        if (atuais.length != ordem.length || !atuais.every(function (m) { return ordem.includes(m.materialId); })) return res.status(400).json({ mensagem: 'A ordem deve conter exatamente seus materiais desejados.' });
        if (ordem.length) await model.ordenarDesejos(req.usuarioId, ordem);
        res.json({ mensagem: 'Prioridades salvas.' });
    } catch (erro) { console.error(erro.message); res.status(500).json({ mensagem: 'Erro ao alterar prioridades.' }); }
}
module.exports = { saude: saude, catalogo: catalogo, meusDados: meusDados, salvarEpisodio: salvarEpisodio, salvarMaterial: salvarMaterial, ordenarDesejos: ordenarDesejos, tempoValido: tempoValido };

var acervo = require('../../site/public/js/acervo-catalogo');
async function carregarAcervo(req,res) {
    try { res.json(await model.registrosAcervo(req.usuarioId)); }
    catch (erro) { console.error(erro.message); res.status(500).json({mensagem:'Erro ao carregar anotações.'}); }
}
async function salvarAcervo(req,res) {
    var categoria=req.params.categoria, id=Number(req.params.id), b=req.body || {};
    if (!['episodio','livro','produto'].includes(categoria) || !inteiroPositivo(id) ||
        !Number.isInteger(b.nota) || b.nota<0 || b.nota>5 || typeof b.comentario!=='string' ||
        b.comentario.length>2000 || !['disponivel','desejado','comprado','possui'].includes(b.status) ||
        (categoria!=='produto' && b.status!=='disponivel') ||
        (categoria==='produto' && b.status!=='possui' && (b.comentario!=='' || b.nota!==0))) {
        return res.status(400).json({mensagem:'Dados do registro inválidos.'});
    }
    try {
        var existe = categoria==='produto' ? acervo.produtos.some(p=>p.id===id) :
            (await (categoria==='episodio'?model.existeEpisodio(id):model.existeMaterial(id))).length>0;
        if (!existe) return res.status(404).json({mensagem:'Item não encontrado.'});
        await model.salvarAcervo(req.usuarioId,categoria,id,b.nota,b.comentario.trim(),b.status);
        res.json({mensagem:'Registro salvo.'});
    } catch(erro) { console.error(erro.message); res.status(500).json({mensagem:'Erro ao salvar registro.'}); }
}
module.exports.carregarAcervo=carregarAcervo;
module.exports.salvarAcervo=salvarAcervo;
