var express = require('express');
var router = express.Router();
var controller = require('../controllers/arquivoController');
var autenticar = require('../utils/autenticacao').obrigatoria;
// Teste público de conexão; as informações pessoais continuam protegidas.
router.get('/saude', controller.saude);
router.get('/capas-acervo', require('../controllers/capasAcervoController').capas);
router.use(autenticar);
router.get('/catalogo', controller.catalogo);
router.get('/meus-dados', controller.meusDados);
router.put('/episodios/:id', controller.salvarEpisodio);
router.put('/materiais/:id', controller.salvarMaterial);
router.put('/desejos/ordenar', controller.ordenarDesejos);
router.get('/acervo', controller.carregarAcervo);
router.put('/acervo/:categoria/:id', controller.salvarAcervo);
var preferencias = require('../controllers/preferenciasController');
router.get('/preferencias/tema', preferencias.consultar);
router.put('/preferencias/tema', preferencias.salvar);
module.exports = router;
