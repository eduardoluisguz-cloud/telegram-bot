const express = require('express') //inicio express
const router = express.Router() //para definir la ruta
const controller = require('../../controllers/worker/user-controller.js')  // importa el controlador de usuarios = "users"

router.get('/:id', controller.findOne) // toma el valor de id de la peticion y lo envia al controlador //

module.exports = router //exporta la ruta