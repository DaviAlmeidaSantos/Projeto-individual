// Execute somente em um ambiente de teste, com o catálogo instalado e o servidor ativo.
require('dotenv').config();
const assert = require('node:assert/strict');
const mysql = require('mysql2/promise');
const base = process.env.TEST_BASE_URL || ('http://localhost:' + (process.env.APP_PORT || 3333));
async function pedir(rota, metodo, dados, token) {
    const headers = {'Content-Type':'application/json'};
    if(token) headers.Authorization = 'Bearer ' + token;
    const resposta = await fetch(base + rota, {method:metodo || 'GET',headers,body:dados===undefined?undefined:JSON.stringify(dados)});
    const corpo = await resposta.json();
    return {status:resposta.status, corpo};
}
async function testar() {
    const conexao = await mysql.createConnection({host:process.env.DB_HOST||'127.0.0.1',port:Number(process.env.DB_PORT)||3306,user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_DATABASE||'arquivo_paranormal'});
    const prefixo = 'teste-ap-' + Date.now();
    const emails = [prefixo+'-a@example.invalid',prefixo+'-b@example.invalid'];
    const senha = 'Teste12345!';
    try {
        assert.equal((await pedir('/api/saude')).status,200);
        let tokens = [], ids=[];
        for(let i=0;i<emails.length;i++){
            assert.equal((await pedir('/usuarios/cadastrar','POST',{nomeServer:'Conta de teste',emailServer:emails[i],senhaServer:senha})).status,201);
            let login=await pedir('/usuarios/autenticar','POST',{emailServer:emails[i],senhaServer:senha});
            assert.equal(login.status,200);tokens.push(login.corpo.token);ids.push(login.corpo.id);
        }
        assert.equal((await pedir('/usuarios/cadastrar','POST',{nomeServer:'Duplicado',emailServer:emails[0],senhaServer:senha})).status,409);
        assert.equal((await pedir('/api/meus-dados')).status,401);
        let cat=(await pedir('/api/catalogo','GET',undefined,tokens[0])).corpo;
        assert.ok(cat.episodios.length>0 && cat.materiais.length>0);
        let ep=cat.episodios[0].id, mat=cat.materiais[0].id;
        assert.equal((await pedir('/api/episodios/'+ep,'PUT',{assistido:false,nota:0,favorito:false,tempo:'12:34'},tokens[0])).status,200);
        assert.equal((await pedir('/api/materiais/'+mat,'PUT',{status:'lendo',pagina:42},tokens[0])).status,200);
        let nova=(await pedir('/usuarios/autenticar','POST',{emailServer:emails[0],senhaServer:senha})).corpo.token;
        let dados=(await pedir('/api/meus-dados','GET',undefined,nova)).corpo;
        assert.equal(dados.episodios[0].tempo,'12:34'); assert.equal(Number(dados.materiais[0].pagina),42);
        let outra=(await pedir('/api/meus-dados','GET',undefined,tokens[1])).corpo;
        assert.equal(outra.episodios.length,0);assert.equal(outra.materiais.length,0);
        // Verifica constraints no banco real, sem modificar contas reais.
        await assert.rejects(conexao.execute('INSERT INTO usuario_episodio(fk_usuario,fk_episodio,nota) VALUES (?,?,?)',[ids[0],ep,9]));
        await assert.rejects(conexao.execute('UPDATE usuario_episodio SET nota=6 WHERE fk_usuario=? AND fk_episodio=?',[ids[0],ep]), e=>['ER_CHECK_CONSTRAINT_VIOLATED','ER_CONSTRAINT_FAILED'].includes(e.code)||e.errno===3819||e.errno===4025);
        let [linhas]=await conexao.execute('SELECT MAX(id) AS maximo FROM episodio');
        let inexistente=Number(linhas[0].maximo)+1;
        await assert.rejects(conexao.execute('INSERT INTO usuario_episodio(fk_usuario,fk_episodio) VALUES (?,?)',[ids[0],inexistente]),e=>e.errno===1452);
        await assert.rejects(conexao.execute('INSERT INTO usuario_episodio(fk_usuario,fk_episodio) VALUES (?,?)',[ids[0],ep]),e=>e.errno===1062);
        await conexao.execute('DELETE FROM usuario WHERE id=?',[ids[0]]);
        let [restos]=await conexao.execute('SELECT COUNT(*) AS n FROM usuario_episodio WHERE fk_usuario=?',[ids[0]]);
        assert.equal(Number(restos[0].n),0);
        [restos]=await conexao.execute('SELECT COUNT(*) AS n FROM usuario_material WHERE fk_usuario=?',[ids[0]]);
        assert.equal(Number(restos[0].n),0);
        console.log('PASSOU: cadastro, autenticação, persistência, isolamento, CHECK, FK, PK composta e CASCADE.');
    } finally {
        await conexao.execute('DELETE FROM usuario WHERE email IN (?,?)',emails);
        await conexao.end();
    }
}
testar().catch(erro=>{console.error(erro.message);process.exitCode=1;});
