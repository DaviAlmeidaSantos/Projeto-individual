# Dashboard do Arquivo Paranormal

A versão anterior era demonstrativa e não salvava dados. **Esta versão está integrada à API Node.js/Express e ao MySQL**, com login, cadastro e registro individual de episódios e materiais. As quatro telas da dashboard continuam presentes.

Para instalar e executar, leia **`README-INSTALACAO.md`**.

Para conferir a modelagem, leia **`DER-ARQUIVO-PARANORMAL.md`** e o SQL em **`src/database/script-tabelas.sql`**.

## Atualização do acervo pessoal
Em um banco já existente, execute **src/database/migracao-acervo.sql** no MySQL antes de reiniciar o servidor. A migração é aditiva e pode ser repetida; não apaga os registros anteriores. Em instalações novas, script-tabelas.sql já inclui a atualização. Use Node 18+ para as consultas de capas.
- Comentários privados dos episódios e avaliações/comentários dos livros ficam em usuario_acervo, vinculados ao usuário autenticado. No modo demo ficam no localStorage separado.
- Produtos: catálogo, desejado, comprado (aguardando) e possui (recebido); comentários só para itens recebidos.
- Capas de 81 episódios referenciam o CDN do YouTube, com IDs obtidos do módulo de episódios da wiki: https://ordemparanormal.fandom.com/wiki/M%C3%B3dulo:Epis%C3%B3dios/dados. Os 3 vídeos de A Vigília ainda precisam dos IDs confirmados. A contagem original e os IDs do banco não foram alterados. 
- Livros: catálogo consultado em https://jamboeditora.com.br/categoria/ordem-paranormal-2/ e https://jamboeditora.com.br/selos-literarios/ordem-paranormal/. Produtos: https://ordostudios.com/collections/todos-os-produtos. O servidor tenta obter as imagens comerciais dessas fontes e usa o logo local quando indisponíveis. Não há compras no site nem importação de conteúdo integral. Créditos das imagens pertencem aos titulares.
