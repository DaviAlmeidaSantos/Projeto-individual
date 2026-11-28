# Instalação e validação da VM Linux

O banco ficará em uma VM Ubuntu Server, separado do servidor Node.js. Estes passos precisam ser executados no seu computador ou ambiente autorizado. Não foram executados aqui.

1. Crie uma VM no VirtualBox (Ubuntu Server LTS; 2 vCPU, 2 GB RAM, disco de 20 GB são parâmetros sugeridos). Use NAT para atualização e uma segunda interface **somente host** para comunicação privada com o computador. Não publique a porta MySQL na internet.
2. Na VM, instale o serviço: `sudo apt update` e `sudo apt install mysql-server`. Confira `sudo systemctl status mysql` e `ip -br addr` para encontrar o IP privado.
3. Copie `src/database/script-tabelas.sql` para a VM, por exemplo usando SCP na rede privada, e execute `sudo mysql < script-tabelas.sql`.
4. No arquivo `/etc/mysql/mysql.conf.d/mysqld.cnf`, configure `bind-address` para o IP privado da VM. Reinicie com `sudo systemctl restart mysql`.
5. No MySQL da VM, crie um usuário de aplicação limitado. Troque IP e senha por valores próprios antes de executar:

```sql
CREATE USER 'arquivo_app'@'IP_PRIVADO_DO_HOST' IDENTIFIED BY 'SENHA_FORTE_EXCLUSIVA';
GRANT SELECT, INSERT, UPDATE, DELETE ON arquivo_paranormal.* TO 'arquivo_app'@'IP_PRIVADO_DO_HOST';
```

6. Se utilizar UFW, permita a porta 3306 apenas para o IP privado do host: `sudo ufw allow from IP_PRIVADO_DO_HOST to any port 3306 proto tcp`. Não abra acesso externo. No `.env` do site, configure `DB_HOST` com o IP da VM, `DB_USER=arquivo_app`, `DB_PASSWORD` com a senha, `DB_PORT=3306` e `DB_DATABASE=arquivo_paranormal`. Gere um AUTH_SECRET próprio; nunca publique `.env`.
7. No host execute `npm install`, `npm start`, abra `http://localhost:3333/api/saude` e confirme `banco: conectado`. Execute `npm run test:mysql` apenas na instalação de teste; o script cria e remove duas contas temporárias.
8. Teste no navegador: cadastre uma conta de teste, faça login, salve um episódio e uma leitura, saia e entre novamente. Confira os valores e os gráficos; repita com outra conta para verificar isolamento. Salve evidências sem mostrar senhas ou tokens.

# Modelagem .mwb

O script `src/database/script-tabelas.sql` contém o modelo físico completo. Abra MySQL Workbench, conecte-se à VM, use **Database > Reverse Engineer**, selecione `arquivo_paranormal`, importe as seis tabelas e revise as cardinalidades no EER Diagram. Salve com **File > Save Model As**, nome `Arquivo-Paranormal.mwb`. O arquivo nativo deve ser gerado pelo Workbench; não está incluído porque o aplicativo não está disponível aqui. Consulte `DER-ARQUIVO-PARANORMAL.md` para a descrição do modelo.
