// Conexão MySQL utilizada por models/controllers da API Web Data Viz.
// O pool evita encerrar uma conexão que já falhou e mantém o servidor ativo.
var mysql = require('mysql2/promise');
var conexoes = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    database: process.env.DB_DATABASE || 'arquivo_paranormal',
    user: process.env.DB_USER || 'arquivo_app',
    password: process.env.DB_PASSWORD || '',
    port: Number(process.env.DB_PORT) || 3306,
    connectTimeout: 5000,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
});
async function executar(instrucao, parametros) {
    if (!parametros) parametros = [];
    var resultado = await conexoes.query(instrucao, parametros);
    return resultado[0];
}
module.exports = { executar: executar, encerrar: function () { return conexoes.end(); } };
