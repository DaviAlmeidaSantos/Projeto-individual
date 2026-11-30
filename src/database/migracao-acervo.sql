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
