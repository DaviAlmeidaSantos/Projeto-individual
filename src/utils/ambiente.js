var path = require('path');
var dotenv = require('dotenv');
var arquivo = process.argv.includes('--local') ? '.env.dev' : '.env';
var resultado = dotenv.config({ path: path.join(__dirname, '..', '..', arquivo) });
if (resultado.error) throw new Error('Não foi possível carregar ' + arquivo + '. Confira a pasta do projeto.');
module.exports = arquivo;
