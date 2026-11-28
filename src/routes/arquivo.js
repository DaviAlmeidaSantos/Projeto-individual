var express = require('express');
var router = express.Router();
var controller = require('../controllers/arquivoController');
var autenticar = require('../utils/autenticacao').obrigatoria;
// Teste público de conexão; as informações pessoais continuam protegidas.
router.get('/saude', controller.saude);
router.use(autenticar);
router.get('/catalogo', controller.catalogo);
router.get('/meus-dados', controller.meusDados);
router.put('/episodios/:id', controller.salvarEpisodio);
router.put('/materiais/:id', controller.salvarMaterial);
router.put('/desejos/ordenar', controller.ordenarDesejos);
module.exports = router;
