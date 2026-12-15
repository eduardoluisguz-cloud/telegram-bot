const express = require('express') //inicio express
const router = express.Router() //para definir la ruta
const controller = require('../../controllers/worker/user-controller.js')  // importa el controlador de usuarios = "users"

router.get('/:id', controller.findOne)

module.exports = router 