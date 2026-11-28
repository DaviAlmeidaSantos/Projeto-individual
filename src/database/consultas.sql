USE arquivo_paranormal;
-- Substitua pelo ID de uma conta já cadastrada no ambiente de teste.
SET @usuario = 1;
-- 1. Quantidade de episódios por campanha.
SELECT c.nome, COUNT(e.id) AS total FROM campanha c LEFT JOIN episodio e ON e.fk_campanha=c.id GROUP BY c.id,c.nome ORDER BY c.ordem;
-- 2. Progresso individual: inclui campanhas sem registros.
SELECT c.nome, COUNT(e.id) AS total, SUM(CASE WHEN ue.assistido=1 THEN 1 ELSE 0 END) AS vistos,
ROUND(100 * SUM(CASE WHEN ue.assistido=1 THEN 1 ELSE 0 END)/NULLIF(COUNT(e.id),0),2) AS percentual
FROM campanha c LEFT JOIN episodio e ON e.fk_campanha=c.id LEFT JOIN usuario_episodio ue ON ue.fk_episodio=e.id AND ue.fk_usuario=@usuario GROUP BY c.id,c.nome ORDER BY c.ordem;
-- 3. Episódios restantes por campanha.
SELECT c.nome, COUNT(e.id) AS restantes FROM campanha c JOIN episodio e ON e.fk_campanha=c.id LEFT JOIN usuario_episodio ue ON ue.fk_episodio=e.id AND ue.fk_usuario=@usuario WHERE COALESCE(ue.assistido,0)=0 GROUP BY c.id,c.nome ORDER BY restantes DESC;
-- 4. Episódio em andamento mais recente.
SELECT c.nome AS campanha,e.titulo,ue.tempo,ue.atualizado_em FROM usuario_episodio ue JOIN episodio e ON e.id=ue.fk_episodio JOIN campanha c ON c.id=e.fk_campanha WHERE ue.fk_usuario=@usuario AND ue.assistido=0 AND ue.tempo<>'' ORDER BY ue.atualizado_em DESC,e.id DESC LIMIT 1;
-- 5. Média de avaliações individuais (zero significa sem avaliação).
SELECT c.nome, ROUND(AVG(NULLIF(ue.nota,0)),2) AS media FROM usuario_episodio ue JOIN episodio e ON e.id=ue.fk_episodio JOIN campanha c ON c.id=e.fk_campanha WHERE ue.fk_usuario=@usuario AND ue.assistido=1 GROUP BY c.id,c.nome ORDER BY media DESC;
-- 6. Favoritos da conta.
SELECT c.nome,e.titulo,ue.nota FROM usuario_episodio ue JOIN episodio e ON e.id=ue.fk_episodio JOIN campanha c ON c.id=e.fk_campanha WHERE ue.fk_usuario=@usuario AND ue.favorito=1 ORDER BY c.ordem,e.numero;
-- 7. Materiais em andamento.
SELECT m.nome,m.tipo,um.pagina FROM usuario_material um JOIN material m ON m.id=um.fk_material WHERE um.fk_usuario=@usuario AND um.status='lendo' ORDER BY um.atualizado_em DESC;
-- 8. Lista de desejos em ordem de prioridade.
SELECT um.posicao_desejo,m.nome,m.tipo FROM usuario_material um JOIN material m ON m.id=um.fk_material WHERE um.fk_usuario=@usuario AND um.status='desejado' ORDER BY um.posicao_desejo,m.id;
-- 9. Quantidade de materiais por situação.
SELECT um.status, COUNT(*) AS quantidade FROM usuario_material um WHERE um.fk_usuario=@usuario GROUP BY um.status;
-- 10. Materiais com mais de um interessado (agregação sem expor dados pessoais).
SELECT m.nome,COUNT(*) AS interessados FROM material m JOIN usuario_material um ON um.fk_material=m.id WHERE um.status='desejado' GROUP BY m.id,m.nome HAVING COUNT(*)>1 ORDER BY interessados DESC;
