# Conexão do Arquivo Paranormal à VM pelo CMD

A porta 3307 do Windows é encaminhada à porta 3306 da VM pelo VirtualBox (NAT). Configure o redirecionamento somente em 127.0.0.1 no hospedeiro. A porta HTTP do Node.js é 8080 nos arquivos de exemplo. Para MySQL local, utilize a porta 3306.

## Na VM

Confirme o serviço com `sudo systemctl status mysql` e o endereço do gateway com `ip route`. Entre no MySQL com uma conta administradora local. Caso a base ainda não exista, importe `src/database/script-tabelas.sql` (não utilize o SQL do Aquatech).

O erro Access denied indica que o MySQL recusou a autenticação. Não habilite root remotamente. Em ambiente autorizado, crie uma conta limitada à aplicação. Exemplo, supondo que o endereço efetivo da conexão NAT seja 10.0.2.2 (confirme antes):

```sql
CREATE USER 'arquivo_app'@'10.0.2.2' IDENTIFIED BY 'SUA_SENHA_EXCLUSIVA';
GRANT SELECT, INSERT, UPDATE, DELETE ON arquivo_paranormal.* TO 'arquivo_app'@'10.0.2.2';
```

## No Windows (CMD)

Se já possui os arquivos privados, mantenha-os. Em uma instalação nova, copie os modelos:

```cmd
copy .env.example .env
copy .env.dev.example .env.dev
```

Configure DB_USER, DB_PASSWORD e AUTH_SECRET nos arquivos locais. Gere um segredo aleatório com `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

```cmd
npm install
npm run check:db
npm start
```

Em outro CMD, execute `curl http://localhost:8080/api/saude`. O retorno esperado é {"api":"online","banco":"conectado"}. Cadastre uma conta de teste para validar a persistência. Para MySQL local, execute `npm run check:db:local` e `npm run start:local`.

## Privacidade

Não publique senhas, AUTH_SECRET nem arquivos .env reais. Os dois arquivos de exemplo não contêm credenciais reais. Substitua qualquer senha exposta em capturas de tela.
