-- Banco MySQL do Arquivo Paranormal, derivado da arquitetura Web Data Viz.
-- ATENÇÃO: execute somente no banco arquivo_paranormal, NÃO no banco aquatech.
CREATE DATABASE IF NOT EXISTS arquivo_paranormal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE arquivo_paranormal;

CREATE TABLE IF NOT EXISTS usuario (
 id INT PRIMARY KEY AUTO_INCREMENT,
 nome VARCHAR(60) NOT NULL,
 email VARCHAR(150) NOT NULL UNIQUE,
 senha_hash VARCHAR(200) NOT NULL,
 criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS campanha (
 id INT PRIMARY KEY AUTO_INCREMENT,
 nome VARCHAR(100) NOT NULL UNIQUE,
 tipo VARCHAR(40) NOT NULL,
 imagem VARCHAR(255) NOT NULL,
 ordem INT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS episodio (
 id INT PRIMARY KEY AUTO_INCREMENT,
 fk_campanha INT NOT NULL,
 numero INT NOT NULL,
 titulo VARCHAR(120) NOT NULL,
 descricao TEXT,
 imagem VARCHAR(255),
 CONSTRAINT fk_episodio_campanha FOREIGN KEY (fk_campanha) REFERENCES campanha(id),
 CONSTRAINT un_episodio_campanha_numero UNIQUE (fk_campanha, numero),
 CONSTRAINT ck_episodio_numero CHECK (numero > 0)
);
CREATE TABLE IF NOT EXISTS material (
 id INT PRIMARY KEY AUTO_INCREMENT,
 nome VARCHAR(150) NOT NULL UNIQUE,
 tipo VARCHAR(50) NOT NULL
);
CREATE TABLE IF NOT EXISTS usuario_episodio (
 fk_usuario INT NOT NULL,
 fk_episodio INT NOT NULL,
 assistido BOOLEAN NOT NULL DEFAULT FALSE,
 nota TINYINT NOT NULL DEFAULT 0,
 favorito BOOLEAN NOT NULL DEFAULT FALSE,
 tempo VARCHAR(8) NOT NULL DEFAULT '',
 atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 PRIMARY KEY (fk_usuario, fk_episodio),
 CONSTRAINT fk_ue_usuario FOREIGN KEY (fk_usuario) REFERENCES usuario(id) ON DELETE CASCADE,
 CONSTRAINT fk_ue_episodio FOREIGN KEY (fk_episodio) REFERENCES episodio(id),
 CONSTRAINT ck_ue_nota CHECK (nota BETWEEN 0 AND 5)
);
CREATE TABLE IF NOT EXISTS usuario_material (
 fk_usuario INT NOT NULL,
 fk_material INT NOT NULL,
 status ENUM('lido','lendo','desejado') NOT NULL,
 pagina INT UNSIGNED NOT NULL DEFAULT 0,
 posicao_desejo INT DEFAULT NULL,
 atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 PRIMARY KEY (fk_usuario, fk_material),
 CONSTRAINT fk_um_usuario FOREIGN KEY (fk_usuario) REFERENCES usuario(id) ON DELETE CASCADE,
 CONSTRAINT fk_um_material FOREIGN KEY (fk_material) REFERENCES material(id),
 CONSTRAINT ck_um_posicao CHECK (posicao_desejo IS NULL OR posicao_desejo > 0)
);

-- Catálogo compartilhado: cada usuário terá seus próprios registros em usuario_episodio e usuario_material.
INSERT INTO campanha (id, nome, tipo, imagem, ordem) VALUES
 (1, 'A Ordem Paranormal', 'TEMPORADA 01', 'public/assets/temporadas/a-ordem-paranormal-rpg.png', 1),
 (2, 'O Segredo na Floresta', 'TEMPORADA 02', 'public/assets/temporadas/o-segredo-na-floresta-rpg.png', 2),
 (3, 'Desconjuração', 'TEMPORADA 03', 'public/assets/temporadas/desconjuracao-rpg.png', 3),
 (4, 'Calamidade', 'TEMPORADA 04', 'public/assets/temporadas/calamidade-rpg.png', 4),
 (5, 'O Segredo na Ilha', 'SPIN-OFF', 'public/assets/temporadas/o-segredo-na-ilha-rpg.png', 5),
 (6, 'Sinais do Outro Lado', 'SPIN-OFF', 'public/assets/temporadas/sinais-do-outro-lado-rpg.png', 6),
 (7, 'Quarentena', 'ESPECIAL', 'public/assets/temporadas/quarentena-rpg.png', 7),
 (8, 'Natal Macabro', 'ESPECIAL', 'public/assets/temporadas/natal-macabro-rpg.png', 8),
 (9, 'Hexatombe', 'SPIN-OFF', 'public/assets/temporadas/hexatomb-rpg.png', 9),
 (10, 'A Vigília', 'ESPECIAL', 'public/assets/temporadas/vigilia-rpg.png', 10)
ON DUPLICATE KEY UPDATE nome=VALUES(nome), tipo=VALUES(tipo), imagem=VALUES(imagem), ordem=VALUES(ordem);
INSERT INTO episodio (id, fk_campanha, numero, titulo, descricao, imagem) VALUES
 (1, 1, 1, 'Episódio 1', 'Início da investigação dos detetives.', 'public/assets/episodios/01.svg'),
 (2, 1, 2, 'Episódio 2', 'Novas pistas ampliam o mistério.', 'public/assets/episodios/02.svg'),
 (3, 1, 3, 'Episódio Final', 'Conclusão do primeiro caso.', 'public/assets/episodios/03.svg'),
 (4, 2, 1, 'Equipe Kelvin', 'Missão em Carpazinha.', 'public/assets/episodios/04.svg'),
 (5, 2, 2, 'O Sanatório', 'Investigação do sanatório.', 'public/assets/episodios/05.svg'),
 (6, 2, 3, 'Aracnofobia', 'Pistas no Suvaco Seco.', 'public/assets/episodios/06.svg'),
 (7, 2, 4, 'Despedida', 'Uma despedida marca a equipe.', 'public/assets/episodios/07.svg'),
 (8, 2, 5, 'A Casa', 'Exploração da casa na floresta.', 'public/assets/episodios/08.svg'),
 (9, 2, 6, 'Virgulino', 'Imprevistos durante a investigação.', 'public/assets/episodios/09.svg'),
 (10, 2, 7, 'Cemitério', 'Busca no cemitério.', 'public/assets/episodios/10.svg'),
 (11, 2, 8, 'O Segredo', 'O mistério começa a se esclarecer.', 'public/assets/episodios/11.svg'),
 (12, 2, 9, 'Santo Berço', 'Chegada a Santo Berço.', 'public/assets/episodios/12.svg'),
 (13, 2, 10, 'Hotel', 'Uma noite de investigação.', 'public/assets/episodios/13.svg'),
 (14, 2, 11, 'Símbolo', 'Símbolos e novas pistas.', 'public/assets/episodios/14.svg'),
 (15, 2, 12, 'Torre', 'A torre ganha importância.', 'public/assets/episodios/15.svg'),
 (16, 2, 13, 'A Caverna', 'Exploração de uma caverna.', 'public/assets/episodios/16.svg'),
 (17, 2, 14, 'A Porta', 'Uma descoberta exige escolhas.', 'public/assets/episodios/17.svg'),
 (18, 2, 15, 'Manancial', 'Retorno à história da Equipe Kelvin.', 'public/assets/episodios/18.svg'),
 (19, 2, 16, 'Equipe E', 'Encerramento da investigação.', 'public/assets/episodios/19.svg'),
 (20, 3, 1, 'Ordo Realitas', 'Uma nova missão de resgate.', 'public/assets/episodios/20.svg'),
 (21, 3, 2, 'Sangue', 'Investigação de um prédio suspeito.', 'public/assets/episodios/21.svg'),
 (22, 3, 3, 'Transcender', 'Descobertas sobre a transcendência.', 'public/assets/episodios/22.svg'),
 (23, 3, 4, 'Orfanato', 'Pistas levam a um orfanato.', 'public/assets/episodios/23.svg'),
 (24, 3, 5, 'Escriptas', 'Busca pela célula ocultista.', 'public/assets/episodios/24.svg'),
 (25, 3, 6, 'Elizabeth', 'A investigação de Elizabeth avança.', 'public/assets/episodios/25.svg'),
 (26, 3, 7, 'Anfitrião', 'Um jogo desafia os agentes.', 'public/assets/episodios/26.svg'),
 (27, 3, 8, 'Reunião', 'A Ordem reorganiza seus planos.', 'public/assets/episodios/27.svg'),
 (28, 3, 9, 'Mansão Endiabrada', 'Exploração de uma mansão.', 'public/assets/episodios/28.svg'),
 (29, 3, 10, 'Fotografias', 'Fotografias ampliam o mistério.', 'public/assets/episodios/29.svg'),
 (30, 3, 11, 'Lembrar', 'Memórias e decisões.', 'public/assets/episodios/30.svg'),
 (31, 3, 12, 'Mudança', 'Mudanças na equipe.', 'public/assets/episodios/31.svg'),
 (32, 3, 13, 'Bruxa Arrependida', 'A história da mansão ganha contexto.', 'public/assets/episodios/32.svg'),
 (33, 3, 14, 'O Espreitador', 'Preparativos diante do desconhecido.', 'public/assets/episodios/33.svg'),
 (34, 3, 15, 'Divina Comédia', 'Retorno à base e recuperação.', 'public/assets/episodios/34.svg'),
 (35, 3, 16, 'Melodia', 'A missão é retomada.', 'public/assets/episodios/35.svg'),
 (36, 3, 17, 'Sacrifício', 'Preparação para a etapa final.', 'public/assets/episodios/36.svg'),
 (37, 3, 18, 'Enpap', 'A Desconjuração se aproxima.', 'public/assets/episodios/37.svg'),
 (38, 3, 19, 'Tirigan', 'O grupo tenta impedir o evento.', 'public/assets/episodios/38.svg'),
 (39, 3, 20, 'Kian', 'Conclusão da missão contra Kian.', 'public/assets/episodios/39.svg'),
 (40, 4, 1, 'O Começo do Fim', 'Uma pista conduz os agentes à Itália.', 'public/assets/episodios/40.svg'),
 (41, 4, 2, 'Vingança', 'A investigação sob outra perspectiva.', 'public/assets/episodios/41.svg'),
 (42, 4, 3, 'Pacto', 'Mistérios da Família Leone.', 'public/assets/episodios/42.svg'),
 (43, 4, 4, 'Anfiteatro', 'O Coliseu torna-se central.', 'public/assets/episodios/43.svg'),
 (44, 4, 5, 'Ordo Calamitas', 'Memórias da antiga ordem.', 'public/assets/episodios/44.svg'),
 (45, 4, 6, 'Jogos', 'Desafios ligados às Relíquias.', 'public/assets/episodios/45.svg'),
 (46, 4, 7, 'Traição', 'Os Escriptas exploram novas ruínas.', 'public/assets/episodios/46.svg'),
 (47, 4, 8, 'Escolha', 'A equipe avalia alianças.', 'public/assets/episodios/47.svg'),
 (48, 4, 9, 'Síntese', 'Os agentes revisam suas descobertas.', 'public/assets/episodios/48.svg'),
 (49, 4, 10, 'Tempo', 'A mansão volta ao centro da missão.', 'public/assets/episodios/49.svg'),
 (50, 4, 11, 'Guerreiro', 'O conflito decisivo se aproxima.', 'public/assets/episodios/50.svg'),
 (51, 4, 12, 'Olhos', 'O confronto final abre novas questões.', 'public/assets/episodios/51.svg'),
 (52, 5, 1, 'Tipora', 'Chegada à ilha e à mansão.', 'public/assets/episodios/52.svg'),
 (53, 5, 2, 'Praia', 'Um passeio revela estranhezas.', 'public/assets/episodios/53.svg'),
 (54, 5, 3, 'Pavor', 'Desaparecimentos levantam dúvidas.', 'public/assets/episodios/54.svg'),
 (55, 5, 4, 'Pesadelo', 'Pistas ligam acontecimentos às pinturas.', 'public/assets/episodios/55.svg'),
 (56, 5, 5, 'Exórdio', 'A investigação chega à delegacia.', 'public/assets/episodios/56.svg'),
 (57, 5, 6, 'Profecia', 'A tensão aumenta em Tipora.', 'public/assets/episodios/57.svg'),
 (58, 5, 7, 'Prosopagnosia', 'Exploração do terceiro andar.', 'public/assets/episodios/58.svg'),
 (59, 5, 8, 'Florence', 'Desfecho do mistério dos Florence.', 'public/assets/episodios/59.svg'),
 (60, 6, 1, 'Alheios', 'Busca pelo mentor desaparecido.', 'public/assets/episodios/60.svg'),
 (61, 6, 2, 'Parasita', 'Novas evidências em Varminho.', 'public/assets/episodios/61.svg'),
 (62, 6, 3, 'Ainda Eu', 'Sinais levam à granja.', 'public/assets/episodios/62.svg'),
 (63, 6, 4, 'Escolhida', 'O grupo enfrenta fenômenos incomuns.', 'public/assets/episodios/63.svg'),
 (64, 6, 5, 'Os Quatro', 'Uma ausência misteriosa.', 'public/assets/episodios/64.svg'),
 (65, 6, 6, 'TV Varminho', 'Investigação da torre de televisão.', 'public/assets/episodios/65.svg'),
 (66, 6, 7, 'Transmissão', 'Última etapa da busca.', 'public/assets/episodios/66.svg'),
 (67, 7, 1, 'Parte 1', 'Participantes chegam às instalações da Panacea.', 'public/assets/episodios/67.svg'),
 (68, 7, 2, 'Parte 2', 'O grupo investiga o local isolado.', 'public/assets/episodios/68.svg'),
 (69, 8, 1, 'Parte 1', 'Uma viagem de fim de ano.', 'public/assets/episodios/69.svg'),
 (70, 8, 2, 'Parte 2', 'Novas perspectivas do acampamento.', 'public/assets/episodios/70.svg'),
 (71, 8, 3, 'Parte 3', 'Desfecho do especial natalino.', 'public/assets/episodios/71.svg'),
 (72, 9, 1, 'Receptáculo', 'Apresentação dos receptáculos.', 'public/assets/episodios/72.svg'),
 (73, 9, 2, 'Portal', 'Descobertas sobre identidades e missão.', 'public/assets/episodios/73.svg'),
 (74, 9, 3, 'Um Novo Começo', 'Começo do evento.', 'public/assets/episodios/74.svg'),
 (75, 9, 4, 'Máscara', 'Preparativos e alianças.', 'public/assets/episodios/75.svg'),
 (76, 9, 5, 'Encontro', 'Encontros entre grupos rivais.', 'public/assets/episodios/76.svg'),
 (77, 9, 6, 'Decisão', 'Uma decisão divide a equipe.', 'public/assets/episodios/77.svg'),
 (78, 9, 7, 'Consequências', 'As escolhas produzem consequências.', 'public/assets/episodios/78.svg'),
 (79, 9, 8, 'Culpa', 'Dilemas e novas descobertas.', 'public/assets/episodios/79.svg'),
 (80, 9, 9, 'Banho de Sangue', 'A tensão do evento cresce.', 'public/assets/episodios/80.svg'),
 (81, 9, 10, 'Renascimento', 'Conclusão do Hexatombe.', 'public/assets/episodios/81.svg'),
 (82, 10, 1, 'O Vilarejo', 'O vilarejo de Treb Ciach se prepara para a celebração.', 'public/assets/episodios/82.svg'),
 (83, 10, 2, 'A Torre', 'Segunda parte da investigação medieval; resumo específico a confirmar.', 'public/assets/episodios/83.svg'),
 (84, 10, 3, 'Samhain', 'Encerramento do especial durante Samhain; detalhes a confirmar.', 'public/assets/episodios/84.svg')
ON DUPLICATE KEY UPDATE titulo=VALUES(titulo), descricao=VALUES(descricao), imagem=VALUES(imagem);
INSERT INTO material (id, nome, tipo) VALUES
 (1, 'Ordem Paranormal RPG', 'Livro de regras'),
 (2, 'Ordem Paranormal: Iniciação', 'HQ'),
 (3, 'Sobrevivendo ao Horror', 'Suplemento'),
 (4, 'O Segredo na Floresta — Parte 1', 'HQ'),
 (5, 'Enigma do Medo', 'Jogo')
ON DUPLICATE KEY UPDATE nome=VALUES(nome), tipo=VALUES(tipo);

USE arquivo_paranormal;
-- Migração aditiva: preserva usuários, episódios, materiais e registros existentes.
CREATE TABLE IF NOT EXISTS usuario_acervo (
 fk_usuario INT NOT NULL,
 categoria ENUM('episodio','livro','produto') NOT NULL,
 item_id INT NOT NULL,
 nota TINYINT NOT NULL DEFAULT 0,
 comentario VARCHAR(2000) NOT NULL DEFAULT '',
 status ENUM('disponivel','desejado','comprado','possui') NOT NULL DEFAULT 'disponivel',
 PRIMARY KEY (fk_usuario, categoria, item_id),
 CONSTRAINT fk_acervo_usuario FOREIGN KEY (fk_usuario) REFERENCES usuario(id) ON DELETE CASCADE,
 CONSTRAINT ck_acervo_nota CHECK (nota BETWEEN 0 AND 5)
);
INSERT INTO material (id,nome,tipo) VALUES
 (6, 'O Segredo na Floresta — Parte 2', 'HQ'),
 (7, 'Desconjuração — Parte 1', 'HQ'),
 (8, 'Desconjuração — Parte 2', 'HQ'),
 (9, 'Vendeta Oculta', 'Livro de missões'),
 (10, 'Vendeta Oculta 2', 'Livro de missões'),
 (11, 'Casos Paranormais', 'Livro de missões'),
 (12, 'O Espreitador e Outras Histórias', 'Livro'),
 (13, 'O Jogo do Anfitrião', 'Livro-jogo')
ON DUPLICATE KEY UPDATE nome=VALUES(nome), tipo=VALUES(tipo);
UPDATE episodio SET imagem='https://i.ytimg.com/vi/uplnCYc0fDg/hqdefault.jpg' WHERE id=1;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/4Ud5QQ2IEgU/hqdefault.jpg' WHERE id=2;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/dtcsHSAEik8/hqdefault.jpg' WHERE id=3;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/23z-tCHgMGI/hqdefault.jpg' WHERE id=4;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/sq37bBDs8vk/hqdefault.jpg' WHERE id=5;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/qzUD-387XhM/hqdefault.jpg' WHERE id=6;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/NhhnGF1Lpx4/hqdefault.jpg' WHERE id=7;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/mtXiwMX0K-c/hqdefault.jpg' WHERE id=8;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/03Led-EYcA8/hqdefault.jpg' WHERE id=9;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/VldAD6_DMgw/hqdefault.jpg' WHERE id=10;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/gYdRp7eohyQ/hqdefault.jpg' WHERE id=11;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/En2JC9n66bo/hqdefault.jpg' WHERE id=12;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/ZCY9Ez6gzfY/hqdefault.jpg' WHERE id=13;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/lPEH0PmDA9M/hqdefault.jpg' WHERE id=14;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/Rjkt4KpNpBM/hqdefault.jpg' WHERE id=15;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/cOTLH2R_iiE/hqdefault.jpg' WHERE id=16;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/jVJkjOOFIyw/hqdefault.jpg' WHERE id=17;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/o6_N14zB80s/hqdefault.jpg' WHERE id=18;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/BH-yFQo882w/hqdefault.jpg' WHERE id=19;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/b7PvLWZR6pg/hqdefault.jpg' WHERE id=20;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/NWcpezJHlb8/hqdefault.jpg' WHERE id=21;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/NDq5ETNosdA/hqdefault.jpg' WHERE id=22;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/sn4B_3KyzYw/hqdefault.jpg' WHERE id=23;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/3XoyEwGk_MA/hqdefault.jpg' WHERE id=24;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/LepK245_uUw/hqdefault.jpg' WHERE id=25;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/Bi0KoBhpeCw/hqdefault.jpg' WHERE id=26;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/mrJvp64_tL4/hqdefault.jpg' WHERE id=27;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/N0jF0svrc7w/hqdefault.jpg' WHERE id=28;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/epdl81SKm6o/hqdefault.jpg' WHERE id=29;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/lkjp80bSj2g/hqdefault.jpg' WHERE id=30;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/7Nticvm0PbM/hqdefault.jpg' WHERE id=31;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/e7UDrn-wDks/hqdefault.jpg' WHERE id=32;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/g9i8d-bSWRA/hqdefault.jpg' WHERE id=33;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/ta4x_cV5OJw/hqdefault.jpg' WHERE id=34;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/kqF7svnqhy0/hqdefault.jpg' WHERE id=35;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/nAqPmCAuWxo/hqdefault.jpg' WHERE id=36;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/ZEpMspaVfDw/hqdefault.jpg' WHERE id=37;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/reGd6QjPc9s/hqdefault.jpg' WHERE id=38;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/oTCZaA_cHcs/hqdefault.jpg' WHERE id=39;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/TRSlNehdWzs/hqdefault.jpg' WHERE id=40;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/YN4QATSyahs/hqdefault.jpg' WHERE id=41;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/P6Bc3pJ1qrY/hqdefault.jpg' WHERE id=42;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/OsWeJVcojjg/hqdefault.jpg' WHERE id=43;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/2sxn1WyqMq0/hqdefault.jpg' WHERE id=44;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/ev5YLg7AJqY/hqdefault.jpg' WHERE id=45;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/VtElALnxnF0/hqdefault.jpg' WHERE id=46;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/Dh1sYN68vOE/hqdefault.jpg' WHERE id=47;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/dcYEBL45Pdw/hqdefault.jpg' WHERE id=48;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/gxjhNekQ0l4/hqdefault.jpg' WHERE id=49;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/9TGMsocV_bw/hqdefault.jpg' WHERE id=50;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/tdb8jng7qwQ/hqdefault.jpg' WHERE id=51;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/Pf4HzTdA2WE/hqdefault.jpg' WHERE id=52;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/wiGlOf3mCVM/hqdefault.jpg' WHERE id=53;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/hxhsZeREpok/hqdefault.jpg' WHERE id=54;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/b0Rr9RPUnQ4/hqdefault.jpg' WHERE id=55;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/6yHpP3dsaws/hqdefault.jpg' WHERE id=56;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/-ucsTx0u4Lo/hqdefault.jpg' WHERE id=57;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/pVTvxcBJzzU/hqdefault.jpg' WHERE id=58;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/jo426LkONNc/hqdefault.jpg' WHERE id=59;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/k5y48mQTdpE/hqdefault.jpg' WHERE id=60;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/ouAWcImB1WY/hqdefault.jpg' WHERE id=61;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/O24CGT-acoU/hqdefault.jpg' WHERE id=62;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/uQSyXm1oMKw/hqdefault.jpg' WHERE id=63;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/eQ4t1ABNTrs/hqdefault.jpg' WHERE id=64;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/hqLilZQJA2M/hqdefault.jpg' WHERE id=65;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/kZPUmedtdf8/hqdefault.jpg' WHERE id=66;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/3lt1XHoYiBM/hqdefault.jpg' WHERE id=67;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/smuUqb7mbLY/hqdefault.jpg' WHERE id=68;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/YrEdL71DYpY/hqdefault.jpg' WHERE id=69;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/zgaZoMswQG4/hqdefault.jpg' WHERE id=70;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/ipVRX1GeUU/hqdefault.jpg' WHERE id=71;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/DMzwnM6gwBY/hqdefault.jpg' WHERE id=72;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/OOLM72CU84w/hqdefault.jpg' WHERE id=73;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/trLRev31rQ8/hqdefault.jpg' WHERE id=74;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/yh_J363Ork4/hqdefault.jpg' WHERE id=75;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/zsOSZ_r9mhg/hqdefault.jpg' WHERE id=76;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/J55mRb1n5L4/hqdefault.jpg' WHERE id=77;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/K_c2VdmPuLg/hqdefault.jpg' WHERE id=78;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/-7prXUHT8OM/hqdefault.jpg' WHERE id=79;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/p5alZam12ss/hqdefault.jpg' WHERE id=80;
UPDATE episodio SET imagem='https://i.ytimg.com/vi/g53ZfYHUQOw/hqdefault.jpg' WHERE id=81;

CREATE TABLE IF NOT EXISTS usuario_preferencia (
 fk_usuario INT PRIMARY KEY,
 tema VARCHAR(30) NOT NULL DEFAULT 'vigilia',
 CONSTRAINT fk_preferencia_usuario FOREIGN KEY (fk_usuario) REFERENCES usuario(id) ON DELETE CASCADE
);
