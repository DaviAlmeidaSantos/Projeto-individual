var arquivoEnv = require('../utils/ambiente');
var database = require('./config');
async function testar() {
    try {
        console.log('Configuração: ' + arquivoEnv);
        console.log('MySQL: ' + process.env.DB_HOST + ':' + process.env.DB_PORT + ' / ' + process.env.DB_DATABASE);
        var dados = await database.executar('SELECT DATABASE() AS banco');
        console.log('Conectado ao banco: ' + dados[0].banco);
        var tabelas = await database.executar('SHOW TABLES');
        var nomes = tabelas.map(function (t) { return Object.values(t)[0]; });
        var obrigatorias = ['usuario','campanha','episodio','material','usuario_episodio','usuario_material','usuario_acervo','usuario_preferencia'];
        var faltantes = obrigatorias.filter(function (nome) { return !nomes.includes(nome); });
        console.log('Tabelas encontradas: ' + nomes.join(', '));
        if (faltantes.length) { console.error('Tabelas faltantes: ' + faltantes.join(', ')); process.exitCode = 1; }
        else console.log('OK: as oito tabelas necessárias estão presentes.');
    } catch (erro) {
        console.error('Falha na conexão: ' + (erro.code || erro.name));
        var dicas = {ER_ACCESS_DENIED_ERROR:'Confira usuário, senha e host autorizado no MySQL. Não libere root remotamente.',ECONNREFUSED:'Confira a VM, serviço MySQL e redirecionamento NAT.',ETIMEDOUT:'Confira rede, firewall e redirecionamento NAT.',ER_BAD_DB_ERROR:'Importe o script-tabelas.sql no MySQL da VM.'};
        console.error(dicas[erro.code] || 'Confira as configurações da VM e do MySQL.');
        process.exitCode = 1;
    } finally { await database.encerrar(); }
}
testar();
