# Arquivo Paranormal — quadro de trabalho

Proposta de listas e cards com critérios de conclusão. O quadro ainda precisa ser criado na conta Trello.

## Concluído no código local
- Chart.js — rosca e barras aparecem na tela Episódios e usam a conta autenticada.
- Temporadas, Universo, Conheça mais — páginas navegáveis e informações com referências.
- Sobre mim — nome e texto inicial; foto opcional sob decisão do autor.
- Catálogo — 84 registros, capas editoriais próprias e descrições breves; dois detalhes de A Vigília a revisar.
- Diário do Arnaldo — oito registros com ferramenta, pedido, resposta resumida e aplicação.
- SQL demonstrativo — dez consultas.
- README principal — instalação, arquitetura e validação.

## Em validação
- Gráficos com conta real: verificar persistência e atualização após marcar episódios.
- Revisar capas, resumos, texto pessoal e licença da comunidade.
- Executar consultas e teste de integração MySQL.

## A fazer
- Criar VM Linux e instalar MySQL em rede privada.
- Configurar .env e validar endpoint de saúde.
- Gerar EER e salvar .mwb no MySQL Workbench.
- Organizar o quadro real no Trello e anexar evidências.
- Publicar versão completa após revisar licença e validar o ambiente.

## Critérios de aceitação dos cards pendentes
- VM: iniciar Linux e comprovar conectividade privada com o host.
- MySQL: serviço ativo, seis tabelas, catálogo e usuário da aplicação configurado sem exposição pública.
- Persistência: sair, autenticar novamente e confirmar dados da mesma conta; a segunda conta deve continuar independente.
- Chart.js: ambos os gráficos exibem os valores recuperados pelo usuário e atualizam após alteração do progresso.
- SQL: executar as dez consultas, verificar resultados e salvar evidências sem dados pessoais.
- Constraints: executar o teste de integração e confirmar rejeição de dados inválidos.
- Workbench: gerar EER por engenharia reversa e salvar o arquivo .mwb.
- Conteúdo: revisar os resumos editoriais, os títulos, fontes, o texto pessoal e os direitos de uso de imagens.
- Publicação: revisar diff, testes, documentação, gitignore e confirmar o novo commit na branch main.
