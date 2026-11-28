# DER — Arquivo Paranormal

O banco relacional possui **seis tabelas**. `usuario_episodio` e `usuario_material` registram relações N:N entre usuários e catálogos. O par de chaves estrangeiras constitui a chave primária de cada tabela associativa.

```mermaid
erDiagram
    usuario ||--o{ usuario_episodio : acompanha
    episodio ||--o{ usuario_episodio : possui_registros
    campanha ||--|{ episodio : contem
    usuario ||--o{ usuario_material : organiza
    material ||--o{ usuario_material : pertence_a_lista

    usuario {
        int id PK
        varchar nome
        varchar email UK
        varchar senha_hash
        timestamp criado_em
    }
    campanha {
        int id PK
        varchar nome UK
        varchar tipo
        varchar imagem
        int ordem
    }
    episodio {
        int id PK
        int fk_campanha FK
        int numero
        varchar titulo
        text descricao
        varchar imagem
    }
    usuario_episodio {
        int fk_usuario PK,FK
        int fk_episodio PK,FK
        boolean assistido
        tinyint nota
        boolean favorito
        varchar tempo
        timestamp atualizado_em
    }
    material {
        int id PK
        varchar nome UK
        varchar tipo
    }
    usuario_material {
        int fk_usuario PK,FK
        int fk_material PK,FK
        enum status
        int pagina
        int posicao_desejo
        timestamp atualizado_em
    }
```

## Consultas que alimentam a dashboard

```sql
-- Episódios assistidos por campanha, para um usuário:
SELECT c.nome, COUNT(ue.fk_episodio) AS vistos
FROM campanha c
LEFT JOIN episodio e ON e.fk_campanha = c.id
LEFT JOIN usuario_episodio ue ON ue.fk_episodio = e.id
    AND ue.fk_usuario = 1 AND ue.assistido = TRUE
GROUP BY c.id, c.nome;

-- Episódio mais recentemente registrado como em andamento:
SELECT c.nome AS campanha, e.titulo AS episodio, ue.tempo
FROM usuario_episodio ue
JOIN episodio e ON e.id = ue.fk_episodio
JOIN campanha c ON c.id = e.fk_campanha
WHERE ue.fk_usuario = 1 AND ue.assistido = FALSE AND ue.tempo <> ''
ORDER BY ue.atualizado_em DESC LIMIT 1;

-- Próximo item na lista de desejos:
SELECT m.nome, m.tipo
FROM usuario_material um
JOIN material m ON m.id = um.fk_material
WHERE um.fk_usuario = 1 AND um.status = 'desejado'
ORDER BY um.posicao_desejo, um.fk_material LIMIT 1;
```

Substitua o usuário `1` por um ID existente apenas para executar essas consultas no MySQL Workbench. Na API, o ID é extraído do token autenticado, não do navegador.
