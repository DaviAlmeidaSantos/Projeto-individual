
var database=require('../database/config');
var temas=require('../../site/public/js/temas-catalogo');
async function consultar(req,res){
    try{
        var linhas=await database.executar('SELECT tema FROM usuario_preferencia WHERE fk_usuario = ?',[req.usuarioId]);
        var tema=linhas[0]?.tema;
        res.set('Cache-Control','no-store').json({tema:temas.some(t=>t.id===tema)?tema:'vigilia'});
    }catch(e){res.status(500).json({mensagem:'Não foi possível consultar o tema.'});}
}
async function salvar(req,res){
    var tema=req.body?.tema;
    if(!temas.some(t=>t.id===tema))return res.status(400).json({mensagem:'Tema inválido.'});
    try{
        await database.executar('INSERT INTO usuario_preferencia (fk_usuario,tema) VALUES (?,?) ON DUPLICATE KEY UPDATE tema=VALUES(tema)',[req.usuarioId,tema]);
        res.json({tema:tema});
    }catch(e){res.status(500).json({mensagem:'Não foi possível salvar o tema.'});}
}
module.exports={consultar,salvar};
