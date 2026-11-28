# Arquivo Paranormal — banco MySQL e API Web Data Viz

Este projeto usa a arquitetura de API HTTP em **Node.js, Express e MySQL** do ZIP `web-data-viz-aquatech-completo (2).zip` como referência: **frontend → routes → controllers → models → banco**. Não traz as entidades de aquários nem interfere no banco `aquatech`.

## Requisitos

- Node.js 18 ou superior
- MySQL 8.0.16 ou superior
- NPM

## Executar

1. Abra `src/database/script-tabelas.sql` no MySQL Workbench e execute o script completo. Ele cria o banco `arquivo_paranormal`, seis tabelas, dez campanhas, **84 episódios de catálogo** e cinco materiais de exemplo. Não cadastra usuários nem cria progresso fictício. Evite executá-lo sobre um banco existente sem backup: ele faz *upsert* dos registros de catálogo.
2. Copie `.env.example` para `.env` e ajuste `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_PORT`, `DB_DATABASE`, `APP_PORT`. Para `AUTH_SECRET`, use uma sequência longa aleatória exclusiva do seu servidor. Não envie `.env` para o GitHub.
3. No terminal, na pasta do projeto, execute `npm install` e depois `npm start`.
4. Acesse `http://localhost:3333/cadastro.html` para criar uma conta.
5. Faça login em `http://localhost:3333/login.html`; em seguida abra `http://localhost:3333/dashboard.html`.
6. Para conferir se a API e o banco estão conectados, abra `http://localhost:3333/api/saude`. O retorno esperado é `{"api":"online","banco":"conectado"}`.
7. Registre o tempo de um episódio, uma leitura e um material desejado. Recarregue a dashboard: **os dados devem continuar**.

> Não abra `dashboard.html` com duplo clique (`file://`): a API precisa do servidor Node.js ativo. O MySQL também precisa estar instalado e rodando.

## O que fica salvo

| Tabela | Dados | Regra principal |
| --- | --- | --- |
| `usuario` | ID, nome, e-mail e hash da senha | E-mail único |
| `campanha` | Temporadas principais, spin-offs e especiais | Catálogo compartilhado |
| `episodio` | Número, título, descrição e imagem | Único por campanha e número |
| `usuario_episodio` | Assistido, nota, favorito, tempo e atualização | Um registro por usuário/episódio |
| `material` | Livro, HQ, suplemento ou jogo | Catálogo compartilhado |
| `usuario_material` | Lido/lendo/desejado, página e ordem de desejo | Um registro por usuário/material |

Os indicadores **Episódio atual**, **Lendo agora** e **Lista de desejos** são montados a partir dos registros do usuário. O SQL salva a ordem dos desejos. Nenhum usuário vê ou altera o progresso de outra conta, pois o backend utiliza o ID de um token assinado, não um ID enviado pelo navegador.

## Endpoints implementados

| Método | Endpoint | Uso |
| --- | --- | --- |
| GET | `/api/saude` | Verifica a conexão da API com o MySQL (público) |
| POST | `/usuarios/cadastrar` | Cria conta; campos `nomeServer`, `emailServer`, `senhaServer` |
| POST | `/usuarios/autenticar` | Login; campos `emailServer`, `senhaServer` |
| GET | `/usuarios/perfil` | Nome e e-mail do usuário autenticado |
| GET | `/api/catalogo` | Campanhas, episódios e materiais |
| GET | `/api/meus-dados` | Registros pessoais de episódios e leituras |
| PUT | `/api/episodios/:id` | Atualiza assistido, nota, favorito e tempo |
| PUT | `/api/materiais/:id` | Atualiza status de leitura e página |
| PUT | `/api/desejos/ordenar` | Atualiza prioridades usando `{ "ordem": [4, 2] }` |

Rotas com dados pessoais exigem `Authorization: Bearer <token>`. O token é emitido no login, assinado por HMAC e tem validade de oito horas; o navegador mantém o token no `sessionStorage` apenas enquanto a sessão de navegador está aberta. Para uso público, servir sob HTTPS, adicionar controles de proteção, rate limiting e revisar o gerenciamento de sessões.

## Uso do FOR

O `for` está presente na própria dashboard para percorrer os 84 episódios, calcular progresso e mostrar as campanhas. É utilizado também na recuperação de dados da API para associar os episódios aos respectivos registros do usuário.

## Limites atuais

- **Dat-acqu-ino:** não integra o escopo final definido para este projeto.
- As capas das campanhas foram fornecidas pelo autor. As capas individuais dos episódios são editoriais e os resumos são breves; ainda precisam de revisão das referências.
- As informações dos três KPIs começam vazias em contas recém-criadas, o que é correto: não há progresso inventado.
- Não há MySQL em execução neste ambiente de geração: a sintaxe JavaScript, rotas e arquivos foram verificados, mas **é necessário executar o script SQL e realizar testes de integração no MySQL do usuário**.
- Esta entrega NÃO altera o repositório GitHub nem executa SQL em servidores externos.

## Pastas importantes

```
app.js                           Servidor Express
src/database/config.js           Conexão MySQL no padrão Web Data Viz
src/database/script-tabelas.sql  Banco de dados + catálogos
src/routes/                      Endpoints HTTP
src/controllers/                 Validações e regras
src/models/                      Queries SQL parametrizadas
site/dashboard.html              Dashboard com fetch e FOR
site/login.html / site/cadastro.html  Autenticação via API
site/public/css/                CSS do site
site/public/assets/             Imagens locais
.env.example                     Modelo das variáveis de ambiente
```

Para publicar no repositório, veja **`COMO-PUBLICAR-GITHUB.md`**.
