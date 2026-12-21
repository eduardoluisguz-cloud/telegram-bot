const express = require('express')
const router = express.Router()
const controller = require('../../controllers/worker/conversation-controller.js')

router.get('/:id', controller.findOne)
router.post('/', controller.findAll)
router.delete('/:id', controller.delete)

module.exports = router
