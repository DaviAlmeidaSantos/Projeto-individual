var express = require('express');
var router = express.Router();
var controller = require('../controllers/usuarioController');
var auth = require('../utils/autenticacao');
router.post('/cadastrar', controller.cadastrar);
router.post('/autenticar', controller.autenticar);
router.get('/perfil', auth.obrigatoria, controller.perfil);
module.exports = router;
