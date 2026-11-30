# Arquivo Paranormal

Projeto individual de Davi Almeida dos Santos. Wiki acadêmica independente sobre Ordem Paranormal, com acompanhamento pessoal de campanhas, leituras e lista de desejos. Projeto gratuito, não oficial, sem vínculo com os criadores. Consulte os [créditos e a licença](site/conheca.html#licenca).

## Funcionalidades
- Páginas informativas: Universo, Temporadas, Conheça mais, Por trás do paranormal e Diário do Arnaldo.
- Catálogo de 10 campanhas e 84 episódios, com títulos, notas editoriais e capas de campanha enviadas pelo autor e capas tipográficas de episódios (não são thumbnails oficiais).
- Cadastro, autenticação e dashboard pessoal: episódio atual, leitura atual e próximo desejo.
- Progresso, avaliações, favoritos e horários dos episódios; biblioteca com páginas e prioridades.
- Gráficos de rosca e barras usando Chart.js, calculados a partir dos registros da conta. Sem dados inventados na dashboard autenticada.

## Organização do repositório

```text
Projeto-individual/
├── site/           # Páginas HTML, CSS, JavaScript e imagens
│   └── public/     # Assets e arquivos estáticos
├── src/            # API Web Data Viz: rotas, controllers, models e banco
├── docs/           # Documentação, DER, instalação, fontes e planejamento
├── tests/          # Testes automatizados e integração MySQL
├── app.js          # Servidor Node.js
├── package.json
├── .env.example
└── README.md
```

A aplicação mantém as URLs originais (`/dashboard.html`, `/public/...`) por meio do Express. As dez capas de campanha e as fotos fornecidas estão em `site/public/assets/`. As imagens dos jogadores seguem a ordem dos anexos e devem ter associação e créditos revisados antes de publicação pública.

## Tecnologias
HTML, CSS, JavaScript, Node.js, Express, MySQL2, MySQL e Chart.js 4.4.7. O backend segue a estrutura do Web Data Viz (`routes`, `controllers`, `models`, `database`). Não usa frameworks de frontend.

## Execução
1. Instale Node.js 20+ e MySQL 8.0.16+ (CHECK precisa ser aplicado pelo servidor).
2. Execute `src/database/script-tabelas.sql` no MySQL. Ele cria o catálogo e atualiza os títulos mantendo os IDs; não remove registros pessoais.
3. Copie `.env.example` para `.env`, configure os dados do banco e um AUTH_SECRET longo e exclusivo.
4. Execute `npm install`, `npm run check:db` e `npm start`. Acesse `http://localhost:8080` (ou a porta configurada em APP_PORT).
5. Confira `http://localhost:8080/api/saude`. A biblioteca Chart.js é carregada via CDN; se estiver indisponível, os contadores continuam funcionando.

## Banco, infraestrutura e testes
- `src/database/consultas.sql`: 10 consultas demonstrativas (configure @usuario).
- `npm test`: testes automatizados de estrutura, funções, autenticação, catálogo e gráficos.
- `npm run test:mysql`: validação de persistência, contas separadas e constraints em banco de teste real. Requer API ativa e banco configurado. Usa contas temporárias e remove os dados ao terminar.
- `docs/VM-MYSQL.md`: configuração da VM privada Linux e instruções para gerar o arquivo `.mwb` pelo Workbench.
- `docs/DER.svg` e `docs/DER.png`: diagrama derivado do SQL; `docs/DER-ARQUIVO-PARANORMAL.md`: descrição dos relacionamentos. O arquivo nativo `.mwb` ainda deve ser exportado pelo MySQL Workbench.
- `docs/TRELLO.md`: quadro de tarefas proposto.
- `docs/FONTES.md`: referências de conteúdo, limites das capas e licença.

## Situação da entrega
A VM, o teste de persistência com MySQL, a exportação nativa `.mwb`, a revisão da licença e a publicação final precisam de validação no ambiente do autor. O Sobre mim contém um texto inicial baseado na justificativa do projeto e um avatar com iniciais, sem foto pessoal. O Diário reúne prompts e resumos, não a transcrição integral das conversas.

A publicação em GitHub Pages é adequada apenas à parte estática; a API precisa de um servidor Node.js e o MySQL precisa ficar em rede protegida. Nunca exponha `.env`, o banco ou credenciais.

## Acesso demonstrativo sem MySQL
No login, utilize o usuário público de demonstração `Verissimo` e a senha `Admin@123`. Essa conta não possui permissões administrativas, não recebe token da API e não consulta dados reais. A dashboard usa uma cópia local do catálogo e guarda apenas o progresso demonstrativo no navegador, sob uma chave independente. O cadastro de contas reais continua exigindo a API e o MySQL. O formulário valida a senha no navegador e no servidor. Depois de cadastrar, o login recebe os campos preenchidos por POST com resposta sem cache; não se grava a senha em armazenamento local nem na URL. Utilize HTTPS ao publicar a aplicação.

## Conexão com a VM

Consulte [o guia CMD](docs/CONEXAO-VM-CMD.md). `npm run check:db` verifica a autenticação e as oito tabelas sem alterar dados; `npm start` usa `.env` (VM, porta 3307). Para MySQL local, copie `.env.dev.example` para `.env.dev` e use `npm run check:db:local` e `npm run start:local`. A porta local padrão do MySQL é 3306. A porta HTTP dos exemplos é 8080. Preencha as credenciais apenas nos arquivos locais ignorados pelo Git.
