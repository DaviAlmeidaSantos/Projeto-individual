# Publicar atualização geral

O GitHub Pages não executa Node.js/MySQL. Para publicar o repositório completo, use Git.

1. Clone o repositório original `https://github.com/DaviAlmeidaSantos/Projeto-individual.git` no seu computador.
2. Confira `git status` e faça backup de mudanças locais.
3. Copie os arquivos do pacote para a raiz do clone, mantendo `.git`. Remova os HTMLs antigos da raiz e a antiga pasta `public/` (agora estão em `site/`). Mova os MDs de apoio antigos para `docs/`, mantendo apenas o README principal na raiz. Não copie `.env` nem `node_modules`.
4. Execute `npm install` e `npm test` na raiz.
5. Execute `git add -A`, `git commit -m "Comit de atualização geral"` e `git push origin main`.

Antes do push, confirme as associações das fotos e os créditos de origem.
