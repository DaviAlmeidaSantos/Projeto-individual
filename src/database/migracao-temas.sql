USE arquivo_paranormal;

CREATE TABLE IF NOT EXISTS usuario_preferencia (
 fk_usuario INT PRIMARY KEY,
 tema VARCHAR(30) NOT NULL DEFAULT 'vigilia',
 CONSTRAINT fk_preferencia_usuario FOREIGN KEY (fk_usuario) REFERENCES usuario(id) ON DELETE CASCADE
);
