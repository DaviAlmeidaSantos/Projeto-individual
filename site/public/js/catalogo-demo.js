/* Catálogo de demonstração, baseado no script SQL do projeto. */
const catalogoDemo = {
  "campanhas": [
    {
      "id": 1,
      "nome": "A Ordem Paranormal",
      "tipo": "TEMPORADA 01",
      "imagem": "public/assets/temporadas/a-ordem-paranormal-rpg.png",
      "total": 3
    },
    {
      "id": 2,
      "nome": "O Segredo na Floresta",
      "tipo": "TEMPORADA 02",
      "imagem": "public/assets/temporadas/o-segredo-na-floresta-rpg.png",
      "total": 16
    },
    {
      "id": 3,
      "nome": "Desconjuração",
      "tipo": "TEMPORADA 03",
      "imagem": "public/assets/temporadas/desconjuracao-rpg.png",
      "total": 20
    },
    {
      "id": 4,
      "nome": "Calamidade",
      "tipo": "TEMPORADA 04",
      "imagem": "public/assets/temporadas/calamidade-rpg.png",
      "total": 12
    },
    {
      "id": 5,
      "nome": "O Segredo na Ilha",
      "tipo": "SPIN-OFF",
      "imagem": "public/assets/temporadas/o-segredo-na-ilha-rpg.png",
      "total": 8
    },
    {
      "id": 6,
      "nome": "Sinais do Outro Lado",
      "tipo": "SPIN-OFF",
      "imagem": "public/assets/temporadas/sinais-do-outro-lado-rpg.png",
      "total": 7
    },
    {
      "id": 7,
      "nome": "Quarentena",
      "tipo": "ESPECIAL",
      "imagem": "public/assets/temporadas/quarentena-rpg.png",
      "total": 2
    },
    {
      "id": 8,
      "nome": "Natal Macabro",
      "tipo": "ESPECIAL",
      "imagem": "public/assets/temporadas/natal-macabro-rpg.png",
      "total": 3
    },
    {
      "id": 9,
      "nome": "Hexatombe",
      "tipo": "SPIN-OFF",
      "imagem": "public/assets/temporadas/hexatomb-rpg.png",
      "total": 10
    },
    {
      "id": 10,
      "nome": "A Vigília",
      "tipo": "ESPECIAL",
      "imagem": "public/assets/temporadas/vigilia-rpg.png",
      "total": 3
    }
  ],
  "episodios": [
    {
      "id": 1,
      "campanhaId": 1,
      "numero": 1,
      "titulo": "Episódio 1",
      "descricao": "Início da investigação dos detetives.",
      "imagem": "public/assets/episodios/01.svg"
    },
    {
      "id": 2,
      "campanhaId": 1,
      "numero": 2,
      "titulo": "Episódio 2",
      "descricao": "Novas pistas ampliam o mistério.",
      "imagem": "public/assets/episodios/02.svg"
    },
    {
      "id": 3,
      "campanhaId": 1,
      "numero": 3,
      "titulo": "Episódio Final",
      "descricao": "Conclusão do primeiro caso.",
      "imagem": "public/assets/episodios/03.svg"
    },
    {
      "id": 4,
      "campanhaId": 2,
      "numero": 1,
      "titulo": "Equipe Kelvin",
      "descricao": "Missão em Carpazinha.",
      "imagem": "public/assets/episodios/04.svg"
    },
    {
      "id": 5,
      "campanhaId": 2,
      "numero": 2,
      "titulo": "O Sanatório",
      "descricao": "Investigação do sanatório.",
      "imagem": "public/assets/episodios/05.svg"
    },
    {
      "id": 6,
      "campanhaId": 2,
      "numero": 3,
      "titulo": "Aracnofobia",
      "descricao": "Pistas no Suvaco Seco.",
      "imagem": "public/assets/episodios/06.svg"
    },
    {
      "id": 7,
      "campanhaId": 2,
      "numero": 4,
      "titulo": "Despedida",
      "descricao": "Uma despedida marca a equipe.",
      "imagem": "public/assets/episodios/07.svg"
    },
    {
      "id": 8,
      "campanhaId": 2,
      "numero": 5,
      "titulo": "A Casa",
      "descricao": "Exploração da casa na floresta.",
      "imagem": "public/assets/episodios/08.svg"
    },
    {
      "id": 9,
      "campanhaId": 2,
      "numero": 6,
      "titulo": "Virgulino",
      "descricao": "Imprevistos durante a investigação.",
      "imagem": "public/assets/episodios/09.svg"
    },
    {
      "id": 10,
      "campanhaId": 2,
      "numero": 7,
      "titulo": "Cemitério",
      "descricao": "Busca no cemitério.",
      "imagem": "public/assets/episodios/10.svg"
    },
    {
      "id": 11,
      "campanhaId": 2,
      "numero": 8,
      "titulo": "O Segredo",
      "descricao": "O mistério começa a se esclarecer.",
      "imagem": "public/assets/episodios/11.svg"
    },
    {
      "id": 12,
      "campanhaId": 2,
      "numero": 9,
      "titulo": "Santo Berço",
      "descricao": "Chegada a Santo Berço.",
      "imagem": "public/assets/episodios/12.svg"
    },
    {
      "id": 13,
      "campanhaId": 2,
      "numero": 10,
      "titulo": "Hotel",
      "descricao": "Uma noite de investigação.",
      "imagem": "public/assets/episodios/13.svg"
    },
    {
      "id": 14,
      "campanhaId": 2,
      "numero": 11,
      "titulo": "Símbolo",
      "descricao": "Símbolos e novas pistas.",
      "imagem": "public/assets/episodios/14.svg"
    },
    {
      "id": 15,
      "campanhaId": 2,
      "numero": 12,
      "titulo": "Torre",
      "descricao": "A torre ganha importância.",
      "imagem": "public/assets/episodios/15.svg"
    },
    {
      "id": 16,
      "campanhaId": 2,
      "numero": 13,
      "titulo": "A Caverna",
      "descricao": "Exploração de uma caverna.",
      "imagem": "public/assets/episodios/16.svg"
    },
    {
      "id": 17,
      "campanhaId": 2,
      "numero": 14,
      "titulo": "A Porta",
      "descricao": "Uma descoberta exige escolhas.",
      "imagem": "public/assets/episodios/17.svg"
    },
    {
      "id": 18,
      "campanhaId": 2,
      "numero": 15,
      "titulo": "Manancial",
      "descricao": "Retorno à história da Equipe Kelvin.",
      "imagem": "public/assets/episodios/18.svg"
    },
    {
      "id": 19,
      "campanhaId": 2,
      "numero": 16,
      "titulo": "Equipe E",
      "descricao": "Encerramento da investigação.",
      "imagem": "public/assets/episodios/19.svg"
    },
    {
      "id": 20,
      "campanhaId": 3,
      "numero": 1,
      "titulo": "Ordo Realitas",
      "descricao": "Uma nova missão de resgate.",
      "imagem": "public/assets/episodios/20.svg"
    },
    {
      "id": 21,
      "campanhaId": 3,
      "numero": 2,
      "titulo": "Sangue",
      "descricao": "Investigação de um prédio suspeito.",
      "imagem": "public/assets/episodios/21.svg"
    },
    {
      "id": 22,
      "campanhaId": 3,
      "numero": 3,
      "titulo": "Transcender",
      "descricao": "Descobertas sobre a transcendência.",
      "imagem": "public/assets/episodios/22.svg"
    },
    {
      "id": 23,
      "campanhaId": 3,
      "numero": 4,
      "titulo": "Orfanato",
      "descricao": "Pistas levam a um orfanato.",
      "imagem": "public/assets/episodios/23.svg"
    },
    {
      "id": 24,
      "campanhaId": 3,
      "numero": 5,
      "titulo": "Escriptas",
      "descricao": "Busca pela célula ocultista.",
      "imagem": "public/assets/episodios/24.svg"
    },
    {
      "id": 25,
      "campanhaId": 3,
      "numero": 6,
      "titulo": "Elizabeth",
      "descricao": "A investigação de Elizabeth avança.",
      "imagem": "public/assets/episodios/25.svg"
    },
    {
      "id": 26,
      "campanhaId": 3,
      "numero": 7,
      "titulo": "Anfitrião",
      "descricao": "Um jogo desafia os agentes.",
      "imagem": "public/assets/episodios/26.svg"
    },
    {
      "id": 27,
      "campanhaId": 3,
      "numero": 8,
      "titulo": "Reunião",
      "descricao": "A Ordem reorganiza seus planos.",
      "imagem": "public/assets/episodios/27.svg"
    },
    {
      "id": 28,
      "campanhaId": 3,
      "numero": 9,
      "titulo": "Mansão Endiabrada",
      "descricao": "Exploração de uma mansão.",
      "imagem": "public/assets/episodios/28.svg"
    },
    {
      "id": 29,
      "campanhaId": 3,
      "numero": 10,
      "titulo": "Fotografias",
      "descricao": "Fotografias ampliam o mistério.",
      "imagem": "public/assets/episodios/29.svg"
    },
    {
      "id": 30,
      "campanhaId": 3,
      "numero": 11,
      "titulo": "Lembrar",
      "descricao": "Memórias e decisões.",
      "imagem": "public/assets/episodios/30.svg"
    },
    {
      "id": 31,
      "campanhaId": 3,
      "numero": 12,
      "titulo": "Mudança",
      "descricao": "Mudanças na equipe.",
      "imagem": "public/assets/episodios/31.svg"
    },
    {
      "id": 32,
      "campanhaId": 3,
      "numero": 13,
      "titulo": "Bruxa Arrependida",
      "descricao": "A história da mansão ganha contexto.",
      "imagem": "public/assets/episodios/32.svg"
    },
    {
      "id": 33,
      "campanhaId": 3,
      "numero": 14,
      "titulo": "O Espreitador",
      "descricao": "Preparativos diante do desconhecido.",
      "imagem": "public/assets/episodios/33.svg"
    },
    {
      "id": 34,
      "campanhaId": 3,
      "numero": 15,
      "titulo": "Divina Comédia",
      "descricao": "Retorno à base e recuperação.",
      "imagem": "public/assets/episodios/34.svg"
    },
    {
      "id": 35,
      "campanhaId": 3,
      "numero": 16,
      "titulo": "Melodia",
      "descricao": "A missão é retomada.",
      "imagem": "public/assets/episodios/35.svg"
    },
    {
      "id": 36,
      "campanhaId": 3,
      "numero": 17,
      "titulo": "Sacrifício",
      "descricao": "Preparação para a etapa final.",
      "imagem": "public/assets/episodios/36.svg"
    },
    {
      "id": 37,
      "campanhaId": 3,
      "numero": 18,
      "titulo": "Enpap",
      "descricao": "A Desconjuração se aproxima.",
      "imagem": "public/assets/episodios/37.svg"
    },
    {
      "id": 38,
      "campanhaId": 3,
      "numero": 19,
      "titulo": "Tirigan",
      "descricao": "O grupo tenta impedir o evento.",
      "imagem": "public/assets/episodios/38.svg"
    },
    {
      "id": 39,
      "campanhaId": 3,
      "numero": 20,
      "titulo": "Kian",
      "descricao": "Conclusão da missão contra Kian.",
      "imagem": "public/assets/episodios/39.svg"
    },
    {
      "id": 40,
      "campanhaId": 4,
      "numero": 1,
      "titulo": "O Começo do Fim",
      "descricao": "Uma pista conduz os agentes à Itália.",
      "imagem": "public/assets/episodios/40.svg"
    },
    {
      "id": 41,
      "campanhaId": 4,
      "numero": 2,
      "titulo": "Vingança",
      "descricao": "A investigação sob outra perspectiva.",
      "imagem": "public/assets/episodios/41.svg"
    },
    {
      "id": 42,
      "campanhaId": 4,
      "numero": 3,
      "titulo": "Pacto",
      "descricao": "Mistérios da Família Leone.",
      "imagem": "public/assets/episodios/42.svg"
    },
    {
      "id": 43,
      "campanhaId": 4,
      "numero": 4,
      "titulo": "Anfiteatro",
      "descricao": "O Coliseu torna-se central.",
      "imagem": "public/assets/episodios/43.svg"
    },
    {
      "id": 44,
      "campanhaId": 4,
      "numero": 5,
      "titulo": "Ordo Calamitas",
      "descricao": "Memórias da antiga ordem.",
      "imagem": "public/assets/episodios/44.svg"
    },
    {
      "id": 45,
      "campanhaId": 4,
      "numero": 6,
      "titulo": "Jogos",
      "descricao": "Desafios ligados às Relíquias.",
      "imagem": "public/assets/episodios/45.svg"
    },
    {
      "id": 46,
      "campanhaId": 4,
      "numero": 7,
      "titulo": "Traição",
      "descricao": "Os Escriptas exploram novas ruínas.",
      "imagem": "public/assets/episodios/46.svg"
    },
    {
      "id": 47,
      "campanhaId": 4,
      "numero": 8,
      "titulo": "Escolha",
      "descricao": "A equipe avalia alianças.",
      "imagem": "public/assets/episodios/47.svg"
    },
    {
      "id": 48,
      "campanhaId": 4,
      "numero": 9,
      "titulo": "Síntese",
      "descricao": "Os agentes revisam suas descobertas.",
      "imagem": "public/assets/episodios/48.svg"
    },
    {
      "id": 49,
      "campanhaId": 4,
      "numero": 10,
      "titulo": "Tempo",
      "descricao": "A mansão volta ao centro da missão.",
      "imagem": "public/assets/episodios/49.svg"
    },
    {
      "id": 50,
      "campanhaId": 4,
      "numero": 11,
      "titulo": "Guerreiro",
      "descricao": "O conflito decisivo se aproxima.",
      "imagem": "public/assets/episodios/50.svg"
    },
    {
      "id": 51,
      "campanhaId": 4,
      "numero": 12,
      "titulo": "Olhos",
      "descricao": "O confronto final abre novas questões.",
      "imagem": "public/assets/episodios/51.svg"
    },
    {
      "id": 52,
      "campanhaId": 5,
      "numero": 1,
      "titulo": "Tipora",
      "descricao": "Chegada à ilha e à mansão.",
      "imagem": "public/assets/episodios/52.svg"
    },
    {
      "id": 53,
      "campanhaId": 5,
      "numero": 2,
      "titulo": "Praia",
      "descricao": "Um passeio revela estranhezas.",
      "imagem": "public/assets/episodios/53.svg"
    },
    {
      "id": 54,
      "campanhaId": 5,
      "numero": 3,
      "titulo": "Pavor",
      "descricao": "Desaparecimentos levantam dúvidas.",
      "imagem": "public/assets/episodios/54.svg"
    },
    {
      "id": 55,
      "campanhaId": 5,
      "numero": 4,
      "titulo": "Pesadelo",
      "descricao": "Pistas ligam acontecimentos às pinturas.",
      "imagem": "public/assets/episodios/55.svg"
    },
    {
      "id": 56,
      "campanhaId": 5,
      "numero": 5,
      "titulo": "Exórdio",
      "descricao": "A investigação chega à delegacia.",
      "imagem": "public/assets/episodios/56.svg"
    },
    {
      "id": 57,
      "campanhaId": 5,
      "numero": 6,
      "titulo": "Profecia",
      "descricao": "A tensão aumenta em Tipora.",
      "imagem": "public/assets/episodios/57.svg"
    },
    {
      "id": 58,
      "campanhaId": 5,
      "numero": 7,
      "titulo": "Prosopagnosia",
      "descricao": "Exploração do terceiro andar.",
      "imagem": "public/assets/episodios/58.svg"
    },
    {
      "id": 59,
      "campanhaId": 5,
      "numero": 8,
      "titulo": "Florence",
      "descricao": "Desfecho do mistério dos Florence.",
      "imagem": "public/assets/episodios/59.svg"
    },
    {
      "id": 60,
      "campanhaId": 6,
      "numero": 1,
      "titulo": "Alheios",
      "descricao": "Busca pelo mentor desaparecido.",
      "imagem": "public/assets/episodios/60.svg"
    },
    {
      "id": 61,
      "campanhaId": 6,
      "numero": 2,
      "titulo": "Parasita",
      "descricao": "Novas evidências em Varminho.",
      "imagem": "public/assets/episodios/61.svg"
    },
    {
      "id": 62,
      "campanhaId": 6,
      "numero": 3,
      "titulo": "Ainda Eu",
      "descricao": "Sinais levam à granja.",
      "imagem": "public/assets/episodios/62.svg"
    },
    {
      "id": 63,
      "campanhaId": 6,
      "numero": 4,
      "titulo": "Escolhida",
      "descricao": "O grupo enfrenta fenômenos incomuns.",
      "imagem": "public/assets/episodios/63.svg"
    },
    {
      "id": 64,
      "campanhaId": 6,
      "numero": 5,
      "titulo": "Os Quatro",
      "descricao": "Uma ausência misteriosa.",
      "imagem": "public/assets/episodios/64.svg"
    },
    {
      "id": 65,
      "campanhaId": 6,
      "numero": 6,
      "titulo": "TV Varminho",
      "descricao": "Investigação da torre de televisão.",
      "imagem": "public/assets/episodios/65.svg"
    },
    {
      "id": 66,
      "campanhaId": 6,
      "numero": 7,
      "titulo": "Transmissão",
      "descricao": "Última etapa da busca.",
      "imagem": "public/assets/episodios/66.svg"
    },
    {
      "id": 67,
      "campanhaId": 7,
      "numero": 1,
      "titulo": "Parte 1",
      "descricao": "Participantes chegam às instalações da Panacea.",
      "imagem": "public/assets/episodios/67.svg"
    },
    {
      "id": 68,
      "campanhaId": 7,
      "numero": 2,
      "titulo": "Parte 2",
      "descricao": "O grupo investiga o local isolado.",
      "imagem": "public/assets/episodios/68.svg"
    },
    {
      "id": 69,
      "campanhaId": 8,
      "numero": 1,
      "titulo": "Parte 1",
      "descricao": "Uma viagem de fim de ano.",
      "imagem": "public/assets/episodios/69.svg"
    },
    {
      "id": 70,
      "campanhaId": 8,
      "numero": 2,
      "titulo": "Parte 2",
      "descricao": "Novas perspectivas do acampamento.",
      "imagem": "public/assets/episodios/70.svg"
    },
    {
      "id": 71,
      "campanhaId": 8,
      "numero": 3,
      "titulo": "Parte 3",
      "descricao": "Desfecho do especial natalino.",
      "imagem": "public/assets/episodios/71.svg"
    },
    {
      "id": 72,
      "campanhaId": 9,
      "numero": 1,
      "titulo": "Receptáculo",
      "descricao": "Apresentação dos receptáculos.",
      "imagem": "public/assets/episodios/72.svg"
    },
    {
      "id": 73,
      "campanhaId": 9,
      "numero": 2,
      "titulo": "Portal",
      "descricao": "Descobertas sobre identidades e missão.",
      "imagem": "public/assets/episodios/73.svg"
    },
    {
      "id": 74,
      "campanhaId": 9,
      "numero": 3,
      "titulo": "Um Novo Começo",
      "descricao": "Começo do evento.",
      "imagem": "public/assets/episodios/74.svg"
    },
    {
      "id": 75,
      "campanhaId": 9,
      "numero": 4,
      "titulo": "Máscara",
      "descricao": "Preparativos e alianças.",
      "imagem": "public/assets/episodios/75.svg"
    },
    {
      "id": 76,
      "campanhaId": 9,
      "numero": 5,
      "titulo": "Encontro",
      "descricao": "Encontros entre grupos rivais.",
      "imagem": "public/assets/episodios/76.svg"
    },
    {
      "id": 77,
      "campanhaId": 9,
      "numero": 6,
      "titulo": "Decisão",
      "descricao": "Uma decisão divide a equipe.",
      "imagem": "public/assets/episodios/77.svg"
    },
    {
      "id": 78,
      "campanhaId": 9,
      "numero": 7,
      "titulo": "Consequências",
      "descricao": "As escolhas produzem consequências.",
      "imagem": "public/assets/episodios/78.svg"
    },
    {
      "id": 79,
      "campanhaId": 9,
      "numero": 8,
      "titulo": "Culpa",
      "descricao": "Dilemas e novas descobertas.",
      "imagem": "public/assets/episodios/79.svg"
    },
    {
      "id": 80,
      "campanhaId": 9,
      "numero": 9,
      "titulo": "Banho de Sangue",
      "descricao": "A tensão do evento cresce.",
      "imagem": "public/assets/episodios/80.svg"
    },
    {
      "id": 81,
      "campanhaId": 9,
      "numero": 10,
      "titulo": "Renascimento",
      "descricao": "Conclusão do Hexatombe.",
      "imagem": "public/assets/episodios/81.svg"
    },
    {
      "id": 82,
      "campanhaId": 10,
      "numero": 1,
      "titulo": "O Vilarejo",
      "descricao": "O vilarejo de Treb Ciach se prepara para a celebração.",
      "imagem": "public/assets/episodios/82.svg"
    },
    {
      "id": 83,
      "campanhaId": 10,
      "numero": 2,
      "titulo": "A Torre",
      "descricao": "Segunda parte da investigação medieval; resumo específico a confirmar.",
      "imagem": "public/assets/episodios/83.svg"
    },
    {
      "id": 84,
      "campanhaId": 10,
      "numero": 3,
      "titulo": "Samhain",
      "descricao": "Encerramento do especial durante Samhain; detalhes a confirmar.",
      "imagem": "public/assets/episodios/84.svg"
    }
  ],
  "materiais": [
    {
      "id": 1,
      "nome": "Ordem Paranormal RPG",
      "tipo": "Livro de regras"
    },
    {
      "id": 2,
      "nome": "Ordem Paranormal: Iniciação",
      "tipo": "HQ"
    },
    {
      "id": 3,
      "nome": "Sobrevivendo ao Horror",
      "tipo": "Suplemento"
    },
    {
      "id": 4,
      "nome": "O Segredo na Floresta — Parte 1",
      "tipo": "HQ"
    },
    {
      "id": 5,
      "nome": "Enigma do Medo",
      "tipo": "Jogo"
    }
  ]
};
