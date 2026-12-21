const express = require('express')
const router = express.Router()

router.use('/worker/users', require('./worker/users'))
router.use('/worker/conversations', require('./worker/conversations'))


module.exports = router
